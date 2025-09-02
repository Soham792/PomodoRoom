import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Gift, Award, Clock, Coffee } from "lucide-react"

export function RewardsPanel() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card className="backdrop-blur-sm dark:bg-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            Your Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Weekly Goal</span>
                <span className="text-sm text-muted-foreground">15/20 hours</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Monthly Streak</span>
                <span className="text-sm text-muted-foreground">12 days</span>
              </div>
              <Progress value={40} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Points</span>
                <span className="text-sm text-muted-foreground">750/1000</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
          </div>

          <div className="rounded-lg border bg-muted/50 p-4">
            <h4 className="mb-2 font-medium">Current Level: Gold</h4>
            <p className="text-sm text-muted-foreground">You're 250 points away from reaching Platinum level!</p>
            <div className="mt-4 flex justify-end">
              <Button variant="outline" size="sm">
                View All Levels
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="backdrop-blur-sm dark:bg-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gift className="h-5 w-5 text-primary" />
            Rewards
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-primary/10 p-2 text-primary">
                  <Coffee className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-medium">Coffee Shop Voucher</h4>
                  <p className="text-sm text-muted-foreground">$5 off at participating cafes</p>
                </div>
              </div>
              <div className="text-right">
                <Badge variant="secondary" className="mb-1">
                  500 points
                </Badge>
                <Button size="sm">Redeem</Button>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-primary/10 p-2 text-primary">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-medium">Premium Week</h4>
                  <p className="text-sm text-muted-foreground">7 days of premium features</p>
                </div>
              </div>
              <div className="text-right">
                <Badge variant="secondary" className="mb-1">
                  750 points
                </Badge>
                <Button size="sm">Redeem</Button>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border p-4 opacity-60">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-primary/10 p-2 text-primary">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-medium">Online Course Discount</h4>
                  <p className="text-sm text-muted-foreground">20% off selected courses</p>
                </div>
              </div>
              <div className="text-right">
                <Badge variant="secondary" className="mb-1">
                  1000 points
                </Badge>
                <Button size="sm" disabled>
                  Redeem
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-4 flex justify-center">
            <Button variant="outline">View All Rewards</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

