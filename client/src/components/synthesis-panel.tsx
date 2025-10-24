import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Download, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SynthesisPanelProps {
  synthesis: string;
  debateId: string;
}

export function SynthesisPanel({ synthesis }: SynthesisPanelProps) {
  const { toast } = useToast();

  const handleExport = () => {
    toast({
      title: "Export Feature",
      description: "Export functionality coming soon!",
    });
  };

  const handleShare = () => {
    toast({
      title: "Share Feature",
      description: "Share functionality coming soon!",
    });
  };

  return (
    <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-purple-500/5">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="h-6 w-6 text-primary" />
          <CardTitle className="text-2xl">Collective Solution</CardTitle>
        </div>
        <p className="text-sm text-muted-foreground">
          Synthesized insights from all perspectives
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="prose prose-base dark:prose-invert max-w-none leading-relaxed">
          {synthesis.split('\n').map((paragraph, idx) => (
            <p key={idx} className="mb-4 last:mb-0">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 pt-4 border-t">
          <Button onClick={handleExport} variant="outline" data-testid="button-export">
            <Download className="mr-2 h-4 w-4" />
            Export Summary
          </Button>
          <Button onClick={handleShare} variant="outline" data-testid="button-share">
            <Share2 className="mr-2 h-4 w-4" />
            Share Results
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
