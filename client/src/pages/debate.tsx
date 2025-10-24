import { useState } from "react";
import { Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Users, ArrowLeft, Send, Sparkles, CheckCircle2, Circle, Loader2 } from "lucide-react";
import { AgentMessage } from "@/components/agent-message";
import { SynthesisPanel } from "@/components/synthesis-panel";
import { DebateHistory } from "@/components/debate-history";
import type { DebateWithMessages } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Debate() {
  const [challenge, setChallenge] = useState("");
  const [activeDebateId, setActiveDebateId] = useState<string | null>(null);
  const { toast } = useToast();

  const suggestedTopics = [
    "How can we make urban transportation more sustainable?",
    "What's the best approach to reform education for the digital age?",
    "How do we balance AI innovation with ethical concerns?",
  ];

  // Fetch active debate
  const { data: debate, isLoading: debateLoading } = useQuery<DebateWithMessages>({
    queryKey: ["/api/debates", activeDebateId],
    enabled: !!activeDebateId,
    refetchInterval: (query) => {
      const data = query.state.data;
      return data?.status === "in_progress" ? 2000 : false;
    },
  });

  // Fetch debate history
  const { data: history = [] } = useQuery<DebateWithMessages[]>({
    queryKey: ["/api/debates"],
  });

  // Start new debate mutation
  const startDebateMutation = useMutation({
    mutationFn: async (data: { challenge: string }) => {
      return await apiRequest("POST", "/api/debates", data);
    },
    onSuccess: (data) => {
      setActiveDebateId(data.id);
      setChallenge("");
      queryClient.invalidateQueries({ queryKey: ["/api/debates"] });
      toast({
        title: "Debate Started",
        description: "The AI agents are analyzing your challenge...",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to start debate. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleStartDebate = () => {
    if (challenge.trim().length < 10) {
      toast({
        title: "Challenge too short",
        description: "Please provide at least 10 characters",
        variant: "destructive",
      });
      return;
    }
    startDebateMutation.mutate({ challenge: challenge.trim() });
  };

  const handleSelectTopic = (topic: string) => {
    setChallenge(topic);
  };

  const handleSelectHistory = (debateId: string) => {
    setActiveDebateId(debateId);
  };

  const handleNewDebate = () => {
    setActiveDebateId(null);
    setChallenge("");
  };

  const currentRound = debate?.currentRound || 1;
  const totalRounds = debate?.totalRounds || 3;
  const progress = debate ? (currentRound / totalRounds) * 100 : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" data-testid="button-back-home">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Home
              </Button>
            </Link>
            <Separator orientation="vertical" className="h-6" />
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <span className="font-bold">PolyMind</span>
            </div>
          </div>
          {activeDebateId && (
            <Button variant="outline" onClick={handleNewDebate} data-testid="button-new-debate">
              <Sparkles className="mr-2 h-4 w-4" />
              New Debate
            </Button>
          )}
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Sidebar - Debate History */}
          <aside className="hidden lg:block">
            <DebateHistory
              debates={history}
              activeDebateId={activeDebateId}
              onSelectDebate={handleSelectHistory}
            />
          </aside>

          {/* Main Content */}
          <main className="space-y-6">
            {!activeDebateId ? (
              <>
                {/* Challenge Input */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Start a New Debate</CardTitle>
                    <CardDescription>
                      Present a complex challenge for multi-perspective analysis
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Textarea
                        placeholder="Describe your challenge or question... (e.g., How can we reduce carbon emissions in manufacturing?)"
                        value={challenge}
                        onChange={(e) => setChallenge(e.target.value)}
                        className="min-h-32 resize-none text-base"
                        data-testid="input-challenge"
                      />
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {challenge.length} characters
                        </span>
                        <Button
                          onClick={handleStartDebate}
                          disabled={startDebateMutation.isPending || challenge.trim().length < 10}
                          data-testid="button-start-debate"
                        >
                          {startDebateMutation.isPending ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Starting...
                            </>
                          ) : (
                            <>
                              <Send className="mr-2 h-4 w-4" />
                              Start Debate
                            </>
                          )}
                        </Button>
                      </div>
                    </div>

                    {/* Suggested Topics */}
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Suggested Topics:</p>
                      <div className="flex flex-wrap gap-2">
                        {suggestedTopics.map((topic, idx) => (
                          <Button
                            key={idx}
                            variant="outline"
                            size="sm"
                            onClick={() => handleSelectTopic(topic)}
                            className="text-xs h-auto py-2 px-3"
                            data-testid={`button-topic-${idx}`}
                          >
                            {topic}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <>
                {/* Active Debate */}
                {debateLoading ? (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
                      <p className="text-muted-foreground">Loading debate...</p>
                    </CardContent>
                  </Card>
                ) : debate ? (
                  <>
                    {/* Challenge Display */}
                    <Card>
                      <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <Badge variant="secondary" className="mb-2">
                              Challenge
                            </Badge>
                            <CardTitle className="text-xl leading-relaxed">
                              {debate.challenge}
                            </CardTitle>
                          </div>
                          <Badge variant={debate.status === "completed" ? "default" : "secondary"}>
                            {debate.status === "completed" ? "Completed" : "In Progress"}
                          </Badge>
                        </div>
                      </CardHeader>
                    </Card>

                    {/* Progress Tracker */}
                    <Card>
                      <CardContent className="pt-6">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">
                              Round {currentRound} of {totalRounds}
                            </span>
                            <span className="text-sm text-muted-foreground">
                              {Math.round(progress)}% Complete
                            </span>
                          </div>
                          <Progress value={progress} className="h-2" />
                          <div className="flex items-center justify-between">
                            {Array.from({ length: totalRounds }, (_, i) => i + 1).map((round) => (
                              <div key={round} className="flex flex-col items-center gap-2">
                                {round < currentRound ? (
                                  <CheckCircle2 className="h-6 w-6 text-primary" />
                                ) : round === currentRound ? (
                                  <Circle className="h-6 w-6 text-primary animate-pulse" />
                                ) : (
                                  <Circle className="h-6 w-6 text-muted-foreground/30" />
                                )}
                                <span className="text-xs text-muted-foreground">Round {round}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Debate Messages */}
                    <div className="space-y-6">
                      {debate.messages.length === 0 && debate.status === "in_progress" && (
                        <Card>
                          <CardContent className="py-12 text-center">
                            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
                            <p className="text-muted-foreground">
                              AI agents are formulating their perspectives...
                            </p>
                          </CardContent>
                        </Card>
                      )}

                      {Array.from({ length: totalRounds }, (_, i) => i + 1).map((round) => {
                        const roundMessages = debate.messages
                          .filter((m) => m.round === round)
                          .sort((a, b) => a.order - b.order);

                        if (roundMessages.length === 0) return null;

                        return (
                          <div key={round} className="space-y-4">
                            <div className="flex items-center gap-3">
                              <Badge variant="outline">Round {round}</Badge>
                              <Separator className="flex-1" />
                            </div>
                            <div className="space-y-4">
                              {roundMessages.map((message) => (
                                <AgentMessage key={message.id} message={message} />
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Synthesis Panel */}
                    {debate.status === "completed" && debate.synthesis && (
                      <SynthesisPanel synthesis={debate.synthesis} debateId={debate.id} />
                    )}
                  </>
                ) : null}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
