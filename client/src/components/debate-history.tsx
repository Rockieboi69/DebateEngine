import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Clock, MessageSquare } from "lucide-react";
import type { DebateWithMessages } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

interface DebateHistoryProps {
  debates: DebateWithMessages[];
  activeDebateId: string | null;
  onSelectDebate: (debateId: string) => void;
}

export function DebateHistory({ debates, activeDebateId, onSelectDebate }: DebateHistoryProps) {
  if (debates.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Debate History</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground text-center py-8">
            No debates yet. Start your first debate to see it here!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-[calc(100vh-120px)] flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg">Debate History</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-full px-6 pb-6">
          <div className="space-y-3">
            {debates.map((debate) => (
              <button
                key={debate.id}
                onClick={() => onSelectDebate(debate.id)}
                className={`w-full text-left p-4 rounded-lg border transition-all hover-elevate active-elevate-2 ${
                  activeDebateId === debate.id
                    ? "border-primary bg-primary/5"
                    : "border-border"
                }`}
                data-testid={`history-item-${debate.id}`}
              >
                <div className="space-y-2">
                  <p className="text-sm font-medium line-clamp-2 leading-relaxed">
                    {debate.challenge}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{formatDistanceToNow(new Date(debate.createdAt), { addSuffix: true })}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MessageSquare className="h-3 w-3" />
                      <span>{debate.messages?.length || 0} messages</span>
                    </div>
                    <Badge
                      variant={debate.status === "completed" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {debate.status === "completed" ? "Done" : "Active"}
                    </Badge>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
