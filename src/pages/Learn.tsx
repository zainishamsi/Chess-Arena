import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Learn() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Learn</h1>
        <p className="text-muted-foreground">Master chess with lessons and tutorials.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>How to Play Chess - Tutorial</CardTitle>
        </CardHeader>
        <CardContent>
          <iframe
            width="100%"
            height="315"
            src="https://www.youtube.com/embed/jlGmhZa8dQE"
            title="How to Play Chess"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </CardContent>
      </Card>
    </div>
  );
}