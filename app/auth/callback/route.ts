import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
    const { searchParams, origin } = new URL(request.url)
    const code = searchParams.get('code')
    const doctorKey = searchParams.get('doctor_key')
    const next = searchParams.get('next') ?? '/dashboard'

    if (code) {
        const supabase = await createClient()
        const { error } = await supabase.auth.exchangeCodeForSession(code)

        if (!error) {
            // Check user role for smart redirection
            const { data: { user } } = await supabase.auth.getUser();

            if (user) {
                // HANDLE DOCTOR PROMOTION (For Existing Users)
                if (doctorKey === 'HB2025') {
                    // 1. Update Profile Role
                    await supabase.from('profiles').update({ role: 'doctor' }).eq('id', user.id);

                    // 2. Create Doctor Entry (if missing)
                    await supabase.from('doctors').insert({
                        profile_id: user.id,
                        name: user.user_metadata.full_name || 'Dr. ' + (user.email?.split('@')[0] || 'Unknown'),
                        specialty: 'General Physician',
                        fee: '₹500',
                        image_url: 'https://github.com/shadcn.png'
                    }).select().single(); // select helps verify it worked, but we ignore result
                }

                const { data: profile } = await supabase
                    .from('profiles')
                    .select('role')
                    .eq('id', user.id)
                    .single();

                if (profile?.role === 'doctor') {
                    return NextResponse.redirect(`${origin}/doctor/dashboard`)
                }
            }

            return NextResponse.redirect(`${origin}${next}`)
        }
    }

    // return the user to an error page with instructions
    return NextResponse.redirect(`${origin}/auth/auth-code-error`)
}
