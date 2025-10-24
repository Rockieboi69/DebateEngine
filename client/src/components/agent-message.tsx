import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CircuitBoard, Lightbulb, TrendingUp, Shield } from "lucide-react";
import { agentConfigs, type Message, type AgentType } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

interface AgentMessageProps {
  message: Message;
}

const agentIcons = {
  CircuitBoard,
  Lightbulb,
  TrendingUp,
  Shield,
};

const agentColors: Record<AgentType, { bg: string; border: string; text: string }> = {
  engineer: {
    bg: "bg-agent-engineer-light dark:bg-agent-engineer-dark/20",
    border: "border-l-agent-engineer",
    text: "text-agent-engineer",
  },
  visionary: {
    bg: "bg-agent-visionary-light dark:bg-agent-visionary-dark/20",
    border: "border-l-agent-visionary",
    text: "text-agent-visionary",
  },
  economist: {
    bg: "bg-agent-economist-light dark:bg-agent-economist-dark/20",
    border: "border-l-agent-economist",
    text: "text-agent-economist",
  },
  ethical_guardian: {
    bg: "bg-agent-ethical_guardian-light dark:bg-agent-ethical_guardian-dark/20",
    border: "border-l-agent-ethical_guardian",
    text: "text-agent-ethical_guardian",
  },
};

export function AgentMessage({ message }: AgentMessageProps) {
  const agentType = message.agentType as AgentType;
  const config = agentConfigs[agentType];
  const Icon = agentIcons[config.icon as keyof typeof agentIcons];
  const colors = agentColors[agentType];

  // Inline color for icons to ensure they show correctly
  const iconColor = 
    agentType === 'engineer' ? 'hsl(221 83% 53%)' : 
    agentType === 'visionary' ? 'hsl(271 81% 56%)' :
    agentType === 'economist' ? 'hsl(142 76% 36%)' :
    'hsl(38 92% 50%)';

  return (
    <Card 
      className={`border-l-4 ${colors.border} transition-all duration-300`}
      data-testid={`message-${agentType}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`h-10 w-10 rounded-full ${colors.bg} flex items-center justify-center`}>
              <Icon className="h-5 w-5" style={{ color: iconColor }} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-lg">{config.name}</h3>
                <Badge variant="secondary" className="text-xs">
                  {config.description}
                </Badge>
              </div>
            </div>
          </div>
          <span className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(message.createdAt), { addSuffix: true })}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="prose prose-sm max-w-none dark:prose-invert leading-relaxed">
          {message.content.split('\n').map((paragraph, idx) => (
            <p key={idx} className="mb-3 last:mb-0">
              {paragraph}
            </p>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
