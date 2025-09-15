
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function MapLegend() {
    return (
        <Card className="absolute top-4 right-4 bg-black/50 backdrop-blur-lg border-white/20 w-48">
            <CardHeader className="p-3">
                <CardTitle className="text-sm font-medium text-center">Incident Risk Level</CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0">
                <div className="h-2 w-full rounded-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500" />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Low</span>
                    <span>High</span>
                </div>
            </CardContent>
        </Card>
    )
}
