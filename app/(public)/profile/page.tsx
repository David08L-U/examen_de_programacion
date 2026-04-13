import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { UserProfileHeader } from '@/components/UserProfileHeader';
import { SavedPropertiesGrid } from '@/components/SavedPropertiesGrid';
import { AccountPreferences } from '@/components/AccountPreferences';
import { getUserProfileServer, getUserFavoritesServer, getUserStatsServer } from '@/lib/user-server';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const userId = user.id;
  
  // Fetch data in parallel
  const [profile, favorites, stats] = await Promise.all([
    getUserProfileServer(userId),
    getUserFavoritesServer(userId),
    getUserStatsServer(userId)
  ]);

  const userForHeader = {
    name: profile?.full_name || user.user_metadata?.full_name || 'User',
    avatarUrl: profile?.avatar_url || user.user_metadata?.avatar_url || undefined,
    location: profile?.location || undefined,
    memberSince: profile?.member_since ? new Date(profile.member_since).getFullYear().toString() : undefined,
    stats: stats
  };

  return (
    <div className="bg-[#EEF6F6] min-h-screen">
      <main className="p-8 lg:p-12 xl:p-16 max-w-7xl mx-auto w-full">
        <UserProfileHeader user={userForHeader} />

        <Tabs defaultValue="saved" className="w-full">
          <TabsList className="flex items-center gap-8 border-b border-[#19322F]/10 mb-10 overflow-x-auto bg-transparent h-auto p-0 rounded-none justify-start">
            <TabsTrigger 
              value="saved" 
              className="pb-4 px-2 text-[#19322F]/50 data-[state=active]:text-[#19322F] font-medium border-b-2 border-transparent data-[state=active]:border-[#006655] transition-colors whitespace-nowrap rounded-none bg-transparent shadow-none"
            >
              Saved Properties
            </TabsTrigger>
            <TabsTrigger 
              value="visits" 
              className="pb-4 px-2 text-[#19322F]/50 data-[state=active]:text-[#19322F] font-medium border-b-2 border-transparent data-[state=active]:border-[#006655] transition-colors whitespace-nowrap rounded-none bg-transparent shadow-none"
            >
              Scheduled Visits
            </TabsTrigger>
            <TabsTrigger 
              value="settings" 
              className="pb-4 px-2 text-[#19322F]/50 data-[state=active]:text-[#19322F] font-medium border-b-2 border-transparent data-[state=active]:border-[#006655] transition-colors whitespace-nowrap rounded-none bg-transparent shadow-none"
            >
              Preferences & Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="saved" className="mt-0 outline-none">
            <SavedPropertiesGrid properties={favorites} />
          </TabsContent>

          <TabsContent value="visits" className="mt-0 outline-none">
            <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-[#19322F]/5 shadow-sm">
              <h3 className="text-xl font-bold text-[#19322F] mb-2">No scheduled visits</h3>
              <p className="text-[#19322F]/60">You haven't scheduled any property visits yet.</p>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="mt-0 outline-none">
            <AccountPreferences email={user.email || ''} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
