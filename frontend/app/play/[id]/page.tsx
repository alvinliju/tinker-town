import React from 'react'
import NotFound from '@/app/not-found'
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { getPlayRealmData } from '@/utils/supabase/getPlayRealmData'
import PlayClient from '../PlayClient'
import { updateVisitedRealms } from '@/utils/supabase/updateVisitedRealms'
import { formatEmailToName } from '@/utils/formatEmailToName'

export default async function Play({ params, searchParams }: { params: { id: string }, searchParams: { shareId: string } }) {
    const supabase = createClient()
    
    // Add debug logging
    console.log('Attempting to fetch realm:', params.id)
    
    const { data: { session } } = await supabase.auth.getSession()
    const { data: { user } } = await supabase.auth.getUser()

    if (!session || !user) {
        console.log('No session or user found')
        return redirect('/signin')
    }

    // Debug the query
    console.log('Fetching realm with query:', {
        id: params.id,
        shareId: searchParams.shareId
    })

    const { data, error } = !searchParams.shareId ? 
        await supabase.from('realms').select('map_data, owner_id, name').eq('id', params.id).single() 
        : await getPlayRealmData(session.access_token, searchParams.shareId)

    // Log the result
    if (error) {
        console.error('Error fetching realm:', error)
    }
    if (!data) {
        console.log('No realm data found')
    }

    const { data: profile, error: profileError } = await supabase.from('profiles').select('skin').eq('id', user.id).single()
    
    // Show not found page if no data is returned
    if (!data || !profile) {
        const message = error?.message || profileError?.message
        console.log('Showing NotFound page with message:', message)
        return <NotFound specialMessage={message}/>
    }

    const realm = data
    const map_data = realm.map_data

    let skin = profile.skin

    if (searchParams.shareId && realm.owner_id !== user.id) {
        updateVisitedRealms(session.access_token, searchParams.shareId)
    }

    return (
        <PlayClient 
            mapData={map_data} 
            username={formatEmailToName(user.user_metadata.email)} 
            access_token={session.access_token} 
            realmId={params.id} 
            uid={user.id} 
            shareId={searchParams.shareId || ''} 
            initialSkin={skin}
            name={realm.name}
        />
    )
}