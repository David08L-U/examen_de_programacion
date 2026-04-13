"use client";

import { Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

interface AccountPreferencesProps {
  email: string;
}

export function AccountPreferences({ email }: AccountPreferencesProps) {
  const handleViewAllSettings = () => {
    alert("Settings page coming soon!");
  };

  const handleChangeEmail = () => {
    alert("Email change feature coming soon!");
  };

  return (
    <section className="mt-16 bg-white rounded-2xl p-8 border border-[#19322F]/5 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h2 className="text-xl font-bold text-[#19322F]">Account Preferences</h2>
          <p className="text-[#19322F]/50 text-sm mt-1">Manage your account settings and email preferences</p>
        </div>
        <Button 
          variant="link" 
          onClick={handleViewAllSettings}
          className="text-[#006655] font-medium text-sm p-0 h-auto hover:no-underline hover:text-[#19322F]"
        >
          View all settings
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <Label className="text-xs font-bold text-[#19322F]/40 uppercase tracking-wider">
            Email Address
          </Label>
          <div className="flex items-center gap-3 p-1 bg-[#EEF6F6] rounded-lg border border-[#19322F]/10">
            <div className="pl-3 text-[#19322F]/40">
              <Mail className="size-4" />
            </div>
            <Input 
              type="email" 
              value={email} 
              readOnly 
              className="bg-transparent border-none outline-none flex-1 text-[#19322F] text-sm focus-visible:ring-0 focus-visible:ring-offset-0 h-10"
            />
            <Button 
              variant="ghost" 
              onClick={handleChangeEmail}
              className="text-xs text-[#006655] font-medium hover:bg-transparent hover:text-[#19322F]"
            >
              Change
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-xs font-bold text-[#19322F]/40 uppercase tracking-wider">
            Notifications
          </Label>
          <div className="flex items-center justify-between p-3 bg-[#EEF6F6] rounded-lg border border-[#19322F]/10 h-[50px]">
            <span className="text-sm text-[#19322F]">New Property Alerts</span>
            <Switch defaultChecked className="data-[state=checked]:bg-[#006655]" />
          </div>
        </div>
      </div>
    </section>
  );
}
