import { createClient } from './supabase/server';
import { Property } from '@/types/property';

export async function getUserProfileServer(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching user profile (server):', error);
    return null;
  }

  return data;
}

export async function getUserFavoritesServer(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('favorites')
    .select(`
      property_id,
      properties (*)
    `)
    .eq('user_id', userId);

  if (error) {
    console.error('Error fetching user favorites (server):', error);
    return [];
  }

  return (data as unknown as { properties: Property }[]).map((item) => item.properties);
}

export async function getUserStatsServer(userId: string) {
  const supabase = await createClient();
  const { count, error } = await supabase
    .from('favorites')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId);

  if (error) {
    console.error('Error fetching user stats (server):', error);
    return { saved: 0, visits: 0, sold: 0 };
  }

  return {
    saved: count || 0,
    visits: 0,
    sold: 0
  };
}
