import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";

export default function RecentActivities() {
  const { data: activities, isLoading } = useQuery({
    queryKey: ['/api/activities'],
  });

  const mockActivities = [
    {
      id: "1",
      action: "loan_approved",
      description: "Loan approved for Customer #12847",
      createdAt: new Date(Date.now() - 2 * 60 * 1000),
      color: "bg-green-500",
    },
    {
      id: "2", 
      action: "transfer_approved",
      description: "Transfer of ₦500,000 approved",
      createdAt: new Date(Date.now() - 15 * 60 * 1000),
      color: "bg-blue-500",
    },
    {
      id: "3",
      action: "data_exported", 
      description: "Customer data exported",
      createdAt: new Date(Date.now() - 60 * 60 * 1000),
      color: "bg-purple-500",
    },
    {
      id: "4",
      action: "account_updated",
      description: "Account status updated", 
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      color: "bg-orange-500",
    },
  ];

  const displayActivities = (activities as any[]) || mockActivities;

  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    if (diffMins < 60) {
      return diffMins === 1 ? "1 minute ago" : `${diffMins} minutes ago`;
    } else if (diffHours < 24) {
      return diffHours === 1 ? "1 hour ago" : `${diffHours} hours ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activities</h2>
      <Card className="shadow-sm border border-gray-200">
        <CardContent className="p-6">
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-start space-x-3 animate-pulse">
                  <div className="w-2 h-2 bg-gray-300 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-20"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {displayActivities.map((activity) => (
                <div 
                  key={activity.id} 
                  className="flex items-start space-x-3"
                  data-testid={`activity-${activity.id}`}
                >
                  <div className={`w-2 h-2 ${activity.color} rounded-full mt-2`}></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                    <p className="text-xs text-gray-500">{getTimeAgo(new Date(activity.createdAt))}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
