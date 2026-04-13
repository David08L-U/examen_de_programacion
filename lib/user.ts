import { supabase } from './supabase/client';
import { Property } from '@/types/property';

export async function getUserProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching user profile:', error);
    return null;
  }

  return data;
}

export async function getUserFavorites(userId: string) {
  const { data, error } = await supabase
    .from('favorites')
    .select(`
      property_id,
      properties (*)
    `)
    .eq('user_id', userId);

  if (error) {
    console.error('Error fetching user favorites:', error);
    return [];
  }

  // Map the nested properties data
  return (data as unknown as { properties: Property }[]).map((item) => item.properties);
}

export async function getUserStats(userId: string) {
  const { count, error } = await supabase
    .from('favorites')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId);

  if (error) {
    console.error('Error fetching user stats:', error);
    return { saved: 0, visits: 0, sold: 0 };
  }

  return {
    saved: count || 0,
    visits: 0, // Visits not yet implemented
    sold: 0    // Sold not yet implemented
  };
}
