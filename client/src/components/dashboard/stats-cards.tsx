import { useQuery } from "@tanstack/react-query";
import { Clock, CheckCircle, ArrowRightLeft, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function StatsCards() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['/api/dashboard/stats'],
  });

  interface StatsData {
    pendingApprovals: number;
    loansProcessed: number;
    totalTransactions: string;
    activeCustomers: number;
  }

  const statsData = [
    {
      title: "Pending Approvals",
      value: (stats as StatsData)?.pendingApprovals?.toString() || "24",
      icon: Clock,
      bgColor: "bg-orange-100",
      iconColor: "text-orange-600",
      change: "↑ 12%",
      changeColor: "text-orange-600",
    },
    {
      title: "Loans Processed",
      value: (stats as StatsData)?.loansProcessed?.toString() || "187",
      icon: CheckCircle,
      bgColor: "bg-green-100",
      iconColor: "text-green-600",
      change: "↑ 23%",
      changeColor: "text-green-600",
    },
    {
      title: "Total Transactions",
      value: (stats as StatsData)?.totalTransactions || "₦2.4M",
      icon: ArrowRightLeft,
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
      change: "↑ 8%",
      changeColor: "text-green-600",
    },
    {
      title: "Active Customers",
      value: (stats as StatsData)?.activeCustomers?.toString() || "1,247",
      icon: Users,
      bgColor: "bg-purple-100",
      iconColor: "text-purple-600",
      change: "↑ 5%",
      changeColor: "text-green-600",
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-16 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsData.map((stat, index) => (
        <Card key={stat.title} className="shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.title}</p>
                <p 
                  className="text-3xl font-bold text-gray-900"
                  data-testid={`stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {stat.value}
                </p>
              </div>
              <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                <stat.icon className={`${stat.iconColor} h-6 w-6`} />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <span className={`text-sm ${stat.changeColor}`}>{stat.change}</span>
              <span className="text-sm text-gray-500 ml-2">vs last week</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
