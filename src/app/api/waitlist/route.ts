import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email, dogName, breed, hasDnaResults, dnaTest } = body;

        // Validate required fields
        if (!email || !dogName) {
            return NextResponse.json(
                { error: 'Email and dog name are required' },
                { status: 400 }
            );
        }

        // Check if email already exists
        const { data: existing } = await supabase
            .from('waitlist')
            .select('id, position')
            .eq('email', email)
            .single();

        if (existing) {
            return NextResponse.json({
                success: true,
                position: existing.position,
                message: 'Already on waitlist',
            });
        }

        // Get current max position
        const { data: maxData } = await supabase
            .from('waitlist')
            .select('position')
            .order('position', { ascending: false })
            .limit(1)
            .single();

        const nextPosition = (maxData?.position || 0) + 1;

        // Insert new waitlist entry
        const { data, error } = await supabase
            .from('waitlist')
            .insert({
                email,
                dog_name: dogName,
                breed: breed || null,
                has_dna_results: hasDnaResults || false,
                dna_test: dnaTest || null,
                position: nextPosition,
            })
            .select()
            .single();

        if (error) {
            console.error('Supabase error:', error);
            return NextResponse.json(
                { error: 'Failed to join waitlist' },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            position: data.position,
        });
    } catch (error) {
        console.error('API error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
