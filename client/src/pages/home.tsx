import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CircuitBoard, Lightbulb, TrendingUp, Shield, ArrowRight, Users, Zap, Target, ChevronDown } from "lucide-react";
import { agentConfigs } from "@shared/schema";

export default function Home() {
  const suggestedChallenges = [
    "How can we make urban transportation more sustainable?",
    "What's the best approach to reform education for the digital age?",
    "How do we balance AI innovation with ethical concerns?",
    "What strategies can reduce food waste in cities?",
  ];

  const agentIcons = {
    CircuitBoard,
    Lightbulb,
    TrendingUp,
    Shield,
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Users className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">PolyMind</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </a>
            <a href="#agents" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Our Agents
            </a>
            <a href="#examples" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Examples
            </a>
          </nav>
          <Link href="/debate">
            <Button data-testid="button-start-debate">
              Start Debating
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-purple-500/5 to-green-500/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="mb-6" variant="secondary">
              AI-Powered Multi-Perspective Analysis
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Transform Complex Challenges into{" "}
              <span className="bg-gradient-to-r from-primary via-purple-600 to-green-600 bg-clip-text text-transparent">
                Balanced Solutions
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed">
              PolyMind simulates real-world think-tank debates in seconds. Four AI personas debate, critique, and refine ideas from technical, innovative, economic, and ethical perspectives.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/debate">
                <Button size="lg" className="px-8" data-testid="button-hero-start">
                  Start Brainstorming
                  <Zap className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="px-8" asChild>
                <a href="#how-it-works">
                  Learn More
                  <ChevronDown className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience collaborative AI reasoning in four simple steps
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Present Challenge",
                description: "Describe your complex problem or idea that needs multi-perspective analysis",
                icon: Target,
              },
              {
                step: "2",
                title: "Agents Analyze",
                description: "Four AI personas evaluate from technical, innovative, economic, and ethical angles",
                icon: Users,
              },
              {
                step: "3",
                title: "Dynamic Debate",
                description: "Agents critique and refine each other's positions across multiple rounds",
                icon: Zap,
              },
              {
                step: "4",
                title: "Synthesized Solution",
                description: "Receive a balanced, actionable insight that merges all perspectives",
                icon: ArrowRight,
              },
            ].map((item) => (
              <Card key={item.step} className="relative hover-elevate">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <Badge variant="outline">{item.step}</Badge>
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">{item.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Agent Showcase */}
      <section id="agents" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Meet Your AI Think Tank</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Four distinct personas bring diverse expertise to every challenge
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(agentConfigs).map(([key, config]) => {
              const Icon = agentIcons[config.icon as keyof typeof agentIcons];
              const colorClass = `agent-${key.replace('_', '-')}`;
              
              return (
                <Card key={key} className="hover-elevate" data-testid={`card-agent-${key}`}>
                  <CardHeader className="items-center text-center pb-4">
                    <div className={`h-16 w-16 rounded-full bg-${colorClass}-light dark:bg-${colorClass}-dark/20 flex items-center justify-center mb-4`}>
                      <Icon className={`h-8 w-8 text-${colorClass}`} style={{
                        color: key === 'engineer' ? 'hsl(221 83% 53%)' : 
                               key === 'visionary' ? 'hsl(271 81% 56%)' :
                               key === 'economist' ? 'hsl(142 76% 36%)' :
                               'hsl(38 92% 50%)'
                      }} />
                    </div>
                    <CardTitle className="text-xl">{config.name}</CardTitle>
                    <CardDescription>{config.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center text-sm text-muted-foreground leading-relaxed">
                    {key === 'engineer' && "Evaluates technical feasibility, implementation challenges, and scalability considerations."}
                    {key === 'visionary' && "Explores innovative possibilities, creative solutions, and transformative potential."}
                    {key === 'economist' && "Analyzes cost-effectiveness, ROI implications, and resource optimization strategies."}
                    {key === 'ethical_guardian' && "Examines social impact, ethical implications, and long-term sustainability."}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Example Challenges */}
      <section id="examples" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Explore Complex Challenges</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get started with these thought-provoking topics
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {suggestedChallenges.map((challenge, idx) => (
              <Link key={idx} href="/debate">
                <Card className="hover-elevate active-elevate-2 cursor-pointer transition-all" data-testid={`card-example-${idx}`}>
                  <CardHeader>
                    <CardTitle className="text-base font-medium leading-relaxed">
                      {challenge}
                    </CardTitle>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Experience Multi-Perspective Thinking
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Tackle your most challenging problems with the power of collaborative AI reasoning
          </p>
          <Link href="/debate">
            <Button size="lg" className="px-12" data-testid="button-footer-cta">
              Start Your First Debate
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <span className="font-semibold">PolyMind</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Multi-Agent Brainstorming Platform powered by AI
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
