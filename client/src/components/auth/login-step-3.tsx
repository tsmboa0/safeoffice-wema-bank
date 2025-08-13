import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, Bot, User, Check, Send } from "lucide-react";

interface LoginStep3Props {
  onComplete: () => void;
  onBack: () => void;
}

export default function LoginStep3({ onComplete, onBack }: LoginStep3Props) {
  const [securityAnswer, setSecurityAnswer] = useState("");
  const { toast } = useToast();

  const securityMutation = useMutation({
    mutationFn: async (answer: string) => {
      const response = await apiRequest("POST", "/api/auth/verify-security", { answer });
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Authentication Complete",
        description: "Welcome to SAFE OFFICE Dashboard!",
      });
      onComplete();
    },
    onError: (error) => {
      toast({
        title: "Security Verification Failed",
        description: error.message || "Incorrect security answer. Please try again.",
        variant: "destructive",
      });
      setSecurityAnswer("");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (securityAnswer.trim()) {
      securityMutation.mutate(securityAnswer.trim());
    }
  };

  const handleSendMessage = () => {
    if (securityAnswer.trim()) {
      securityMutation.mutate(securityAnswer.trim());
    }
  };

  return (
    <div className="space-y-6">
      {/* Mini Chat Interface */}
      <div className="bg-gray-50 rounded-lg p-4 h-64 overflow-y-auto">
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-wema-purple rounded-full flex items-center justify-center flex-shrink-0">
              <Bot className="text-white h-4 w-4" />
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm flex-1">
              <p className="text-sm text-gray-700">Hello! For security purposes, I need to ask you a quick question.</p>
              <span className="text-xs text-gray-500">Security Bot • now</span>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-wema-purple rounded-full flex items-center justify-center flex-shrink-0">
              <Bot className="text-white h-4 w-4" />
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm flex-1">
              <p className="text-sm text-gray-700">What is the name of your first manager at Wema Bank?</p>
              <span className="text-xs text-gray-500">Security Bot • now</span>
            </div>
          </div>
          
          {securityAnswer && (
            <div className="flex items-start space-x-3 flex-row-reverse">
              <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="text-white h-4 w-4" />
              </div>
              <div className="bg-wema-purple rounded-lg p-3 text-white flex-1">
                <p className="text-sm">{securityAnswer}</p>
                <span className="text-xs text-purple-200">You • now</span>
              </div>
            </div>
          )}
          
          {securityMutation.isSuccess && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Check className="text-white h-4 w-4" />
              </div>
              <div className="bg-white rounded-lg p-3 shadow-sm flex-1">
                <p className="text-sm text-gray-700">Perfect! Identity verified. You can now access your dashboard.</p>
                <span className="text-xs text-gray-500">Security Bot • now</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Message Input */}
      <form onSubmit={handleSubmit} className="flex space-x-3">
        <Input
          type="text"
          placeholder="Type your answer..."
          value={securityAnswer}
          onChange={(e) => setSecurityAnswer(e.target.value)}
          className="flex-1"
          disabled={securityMutation.isPending}
          data-testid="input-security-answer"
        />
        <Button 
          type="button"
          onClick={handleSendMessage}
          className="bg-wema-purple hover:bg-wema-dark"
          disabled={securityMutation.isPending || !securityAnswer.trim()}
          data-testid="button-send-answer"
        >
          <Send className="h-4 w-4" />
        </Button>
      </form>

      <Button 
        onClick={onComplete}
        className="w-full bg-green-600 hover:bg-green-700"
        disabled={!securityMutation.isSuccess}
        data-testid="button-access-dashboard"
      >
        Access Dashboard
      </Button>

      <div className="mt-6 text-center">
        <Button 
          variant="link" 
          onClick={onBack}
          className="text-gray-500 hover:text-gray-700 text-sm"
          data-testid="button-back-otp"
        >
          ← Back to OTP
        </Button>
      </div>
    </div>
  );
}
