import { 
  BarChart3, 
  ArrowRightLeft, 
  HandCoins, 
  Users, 
  TrendingUp, 
  Settings 
} from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Sidebar() {
  const isMobile = useIsMobile();

  if (isMobile) {
    return null; // Hide sidebar on mobile
  }

  return (
    <aside className="w-64 bg-white shadow-sm border-r border-gray-200 min-h-screen">
      <div className="p-6">
        <nav className="space-y-2">
          <a 
            href="#" 
            className="flex items-center space-x-3 text-wema-purple bg-purple-50 px-3 py-2 rounded-lg"
            data-testid="link-overview"
          >
            <BarChart3 className="h-4 w-4" />
            <span className="font-medium">Overview</span>
          </a>
          <a 
            href="#" 
            className="flex items-center space-x-3 text-gray-600 hover:text-wema-purple hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors"
            data-testid="link-transactions"
          >
            <ArrowRightLeft className="h-4 w-4" />
            <span>Transactions</span>
          </a>
          <a 
            href="#" 
            className="flex items-center space-x-3 text-gray-600 hover:text-wema-purple hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors"
            data-testid="link-loan-management"
          >
            <HandCoins className="h-4 w-4" />
            <span>Loan Management</span>
          </a>
          <a 
            href="#" 
            className="flex items-center space-x-3 text-gray-600 hover:text-wema-purple hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors"
            data-testid="link-customer-data"
          >
            <Users className="h-4 w-4" />
            <span>Customer Data</span>
          </a>
          <a 
            href="#" 
            className="flex items-center space-x-3 text-gray-600 hover:text-wema-purple hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors"
            data-testid="link-analytics"
          >
            <TrendingUp className="h-4 w-4" />
            <span>Analytics</span>
          </a>
          <a 
            href="#" 
            className="flex items-center space-x-3 text-gray-600 hover:text-wema-purple hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors"
            data-testid="link-settings"
          >
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </a>
        </nav>
      </div>
    </aside>
  );
}
