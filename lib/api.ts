import { createClient } from "@/lib/supabase/client";
import { doctors as mockDoctors } from "@/lib/data";

export type Doctor = {
    id: string;
    name: string;
    specialty: string;
    experience: string;
    fee: string;
    image_url?: string;
    bio?: string;
    availability?: {
        days: string[];
        hours: string;
    };
};

export type Appointment = {
    id: string;
    doctor: string; // Doctor Name
    doctor_specialty?: string;
    date: string;
    status: "Upcoming" | "Completed" | "Cancelled" | "Live Now";
    type: "Video" | "In-Person";
    patient_name?: string;
    patient_id: string; // Added for grouping
};


export const api = {
    getDoctors: async (): Promise<Doctor[]> => {
        const supabase = createClient();
        try {
            const { data, error } = await supabase.from('doctors').select('*');
            if (error || !data || data.length === 0) {
                console.warn("Supabase fetch failed or empty, falling back to mock data", error);
                return mockDoctors.map(d => ({
                    id: d.id.toString(),
                    name: d.name,
                    specialty: d.specialty,
                    experience: d.experience,
                    fee: d.fee.toString(),
                    image_url: d.image
                }));
            }
            return data;
        } catch (e) {
            return mockDoctors.map(d => ({
                id: d.id.toString(),
                name: d.name,
                specialty: d.specialty,
                experience: d.experience,
                fee: d.fee.toString(),
                image_url: d.image
            }));
        }
    },

    getAppointments: async (): Promise<Appointment[]> => {
        const supabase = createClient();
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return [];

            const { data, error } = await supabase
                .from('appointments')
                .select(`
                id,
                date,
                status,
                type,
                patient_id,
                doctors ( name, specialty )
            `)
                .eq('patient_id', user.id);

            if (error) throw error;

            return data.map((item: any) => ({
                id: item.id,
                doctor: item.doctors?.name || "Unknown Doctor",
                doctor_specialty: item.doctors?.specialty,
                date: new Date(item.date).toLocaleDateString() + " " + new Date(item.date).toLocaleTimeString(),
                status: item.status,
                type: item.type,
                patient_id: item.patient_id
            }));

        } catch (e) {
            console.error("Failed to fetch appointments", e);
            return [];
        }
    },

    getDoctorAppointments: async (): Promise<Appointment[]> => {
        const supabase = createClient();
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return [];

            const { data: doctorData } = await supabase
                .from('doctors')
                .select('id')
                .eq('profile_id', user.id)
                .single();

            if (!doctorData) {
                return [
                    { id: '1', doctor: 'Self', date: 'Today, 09:00 AM', status: 'Upcoming', type: 'Video', doctor_specialty: '', patient_id: 'mock-1', patient_name: 'Mock Patient' },
                    { id: '2', doctor: 'Self', date: 'Today, 10:30 AM', status: 'Completed', type: 'In-Person', doctor_specialty: '', patient_id: 'mock-1', patient_name: 'Mock Patient' },
                ];
            }

            const { data, error } = await supabase
                .from('appointments')
                .select(`
                    id,
                    date,
                    status,
                    type,
                    patient_id,
                    profiles:patient_id ( full_name )
                `)
                .eq('doctor_id', doctorData.id);

            if (error) throw error;

            return data.map((item: any) => ({
                id: item.id,
                doctor: 'Self',
                patient_name: item.profiles?.full_name || "Unknown Patient",
                patient_id: item.patient_id,
                doctor_specialty: '',
                date: new Date(item.date).toLocaleDateString() + " " + new Date(item.date).toLocaleTimeString(),
                status: item.status,
                type: item.type
            }));
        } catch (e) {
            return [
                { id: '1', doctor: 'Self', date: 'Today, 09:00 AM', status: 'Upcoming', type: 'Video', doctor_specialty: '', patient_id: 'mock-1', patient_name: 'Mock Patient' },
                { id: '2', doctor: 'Self', date: 'Today, 10:30 AM', status: 'Completed', type: 'In-Person', doctor_specialty: '', patient_id: 'mock-1', patient_name: 'Mock Patient' },
                { id: '3', doctor: 'Self', date: 'Today, 11:15 AM', status: 'Upcoming', type: 'Video', doctor_specialty: '', patient_id: 'mock-2', patient_name: 'Another Patient' },
            ];
        }
    },

    updateDoctorProfile: async (profileData: Partial<Doctor>) => {
        const supabase = createClient();
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("Not authenticated");

            const { error } = await supabase
                .from('doctors')
                .upsert({
                    profile_id: user.id,
                    ...profileData,
                    updated_at: new Date().toISOString(),
                }, { onConflict: 'profile_id' });

            if (error) throw error;
            return true;
        } catch (e) {
            console.error("Failed to update profile", e);
            throw e;
        }
    },

    getDoctorProfile: async (): Promise<Doctor | null> => {
        const supabase = createClient();
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return null;

            const { data, error } = await supabase
                .from('doctors')
                .select('*')
                .eq('profile_id', user.id)
                .single();

            if (error) return null;
            return data;
        } catch (e) {
            return null;
        }
    },

    searchDoctors: async (query: string, specialty?: string): Promise<Doctor[]> => {
        const supabase = createClient();
        try {
            let builder = supabase.from('doctors').select('*');

            if (query) {
                builder = builder.ilike('name', `%${query}%`);
            }
            if (specialty && specialty !== 'All') {
                builder = builder.eq('specialty', specialty);
            }

            const { data, error } = await builder;

            if (error || !data) {
                let results = mockDoctors.map(d => ({
                    id: d.id.toString(),
                    name: d.name,
                    specialty: d.specialty,
                    experience: d.experience,
                    fee: d.fee.toString(),
                    image_url: d.image
                }));
                if (query) {
                    results = results.filter(d => d.name.toLowerCase().includes(query.toLowerCase()));
                }
                if (specialty && specialty !== 'All') {
                    results = results.filter(d => d.specialty === specialty);
                }
                return results;
            }

            return data.map(d => ({
                id: d.id,
                name: d.name,
                specialty: d.specialty,
                experience: d.experience,
                fee: d.fee,
                image_url: d.image_url
            }));
        } catch (e) {
            let results = mockDoctors.map(d => ({
                id: d.id.toString(),
                name: d.name,
                specialty: d.specialty,
                experience: d.experience,
                fee: d.fee.toString(),
                image_url: d.image
            }));
            if (query) {
                results = results.filter(d => d.name.toLowerCase().includes(query.toLowerCase()));
            }
            if (specialty && specialty !== 'All') {
                results = results.filter(d => d.specialty === specialty);
            }
            return results;
        }
    },

    createAppointment: async (appointment: { doctor_id: string; date: Date; type: string }) => {
        const supabase = createClient();
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("User not authenticated");

            const { data, error } = await supabase
                .from('appointments')
                .insert({
                    patient_id: user.id,
                    doctor_id: appointment.doctor_id,
                    date: appointment.date.toISOString(),
                    type: appointment.type,
                    status: 'Upcoming'
                })
                .select()
                .single();

            if (error) throw error;
            return data;
        } catch (e) {
            console.error("Failed to create appointment", e);
            throw e;
        }
    },

    getDoctorById: async (id: string): Promise<Doctor | null> => {
        const supabase = createClient();
        try {
            const { data, error } = await supabase
                .from('doctors')
                .select('*')
                .eq('id', id)
                .single();

            if (error) {
                const mock = mockDoctors.find(d => d.id.toString() === id);
                if (mock) return {
                    id: mock.id.toString(),
                    name: mock.name,
                    specialty: mock.specialty,
                    experience: mock.experience,
                    fee: mock.fee.toString(),
                    image_url: mock.image
                };
                return null;
            }

            return data;
        } catch (e) {
            return null;
        }
    }
};
