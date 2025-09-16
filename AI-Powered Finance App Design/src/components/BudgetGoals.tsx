import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { ArrowLeft, Plus, Target, Calendar, DollarSign, TrendingUp } from 'lucide-react';

interface BudgetGoalsProps {
  navigate: (screen: any) => void;
  budgetGoals: any[];
  addBudgetGoal: (goal: any) => void;
  updateBudgetGoal: (id: string, current: number) => void;
  transactions: any[];
}

export function BudgetGoals({ navigate, budgetGoals, addBudgetGoal, updateBudgetGoal, transactions }: BudgetGoalsProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [goalName, setGoalName] = useState('');
  const [goalTarget, setGoalTarget] = useState('');
  const [goalDeadline, setGoalDeadline] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!goalName || !goalTarget || !goalDeadline) return;

    const newGoal = {
      name: goalName,
      target: parseFloat(goalTarget),
      deadline: goalDeadline
    };

    addBudgetGoal(newGoal);
    setGoalName('');
    setGoalTarget('');
    setGoalDeadline('');
    setIsDialogOpen(false);
  };

  // Calculate progress based on income vs expenses for savings goals
  const calculateSavingsProgress = (goal: any) => {
    const goalDate = new Date(goal.deadline);
    const now = new Date();
    const daysLeft = Math.ceil((goalDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    // Calculate savings for the period
    const periodStart = new Date();
    periodStart.setMonth(periodStart.getMonth() - 1); // Last month as example
    
    const periodIncome = transactions
      .filter(t => t.type === 'income' && new Date(t.date) >= periodStart)
      .reduce((sum, t) => sum + t.amount, 0);
    
    const periodExpenses = transactions
      .filter(t => t.type === 'expense' && new Date(t.date) >= periodStart)
      .reduce((sum, t) => sum + t.amount, 0);
    
    const monthlySavings = Math.max(0, periodIncome - periodExpenses);
    const projectedSavings = monthlySavings * (daysLeft / 30);
    
    return {
      current: Math.min(monthlySavings, goal.target),
      projected: Math.min(projectedSavings, goal.target),
      daysLeft
    };
  };

  return (
    <div className="h-screen bg-background overflow-auto">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('dashboard')}
              className="rounded-full p-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1>Budget Goals</h1>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-full bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                New Goal
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Create Budget Goal</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="goalName">Goal Name</Label>
                  <Input
                    id="goalName"
                    placeholder="e.g., Emergency Fund, Vacation"
                    value={goalName}
                    onChange={(e) => setGoalName(e.target.value)}
                    className="rounded-xl"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="goalTarget">Target Amount</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="goalTarget"
                      type="number"
                      step="0.01"
                      placeholder="1000"
                      value={goalTarget}
                      onChange={(e) => setGoalTarget(e.target.value)}
                      className="pl-10 rounded-xl"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="goalDeadline">Target Date</Label>
                  <Input
                    id="goalDeadline"
                    type="date"
                    value={goalDeadline}
                    onChange={(e) => setGoalDeadline(e.target.value)}
                    className="rounded-xl"
                    required
                  />
                </div>
                <Button type="submit" className="w-full rounded-xl">
                  Create Goal
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </motion.div>

        {/* Goals Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <Card className="border-0 shadow-md">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl mx-auto mb-3 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">Active Goals</p>
              <p className="text-2xl font-bold">{budgetGoals.length}</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-md">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl mx-auto mb-3 flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">Total Target</p>
              <p className="text-2xl font-bold">
                ${budgetGoals.reduce((sum, goal) => sum + goal.target, 0).toLocaleString()}
              </p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-md">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl mx-auto mb-3 flex items-center justify-center">
                <DollarSign className="w-6 h-6" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">Total Progress</p>
              <p className="text-2xl font-bold">
                ${budgetGoals.reduce((sum, goal) => {
                  const progress = calculateSavingsProgress(goal);
                  return sum + progress.current;
                }, 0).toLocaleString()}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Goals List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4"
        >
          {budgetGoals.length > 0 ? (
            budgetGoals.map((goal, index) => {
              const progress = calculateSavingsProgress(goal);
              const progressPercentage = (progress.current / goal.target) * 100;
              const isOverdue = new Date(goal.deadline) < new Date();
              
              return (
                <motion.div
                  key={goal.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="border-0 shadow-md hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-semibold mb-1">{goal.name}</h3>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4" />
                              <span>
                                {new Date(goal.deadline).toLocaleDateString()}
                                {isOverdue && ' (Overdue)'}
                              </span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Target className="w-4 h-4" />
                              <span>{progress.daysLeft > 0 ? `${progress.daysLeft} days left` : 'Time expired'}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-lg">
                            ${progress.current.toLocaleString()} / ${goal.target.toLocaleString()}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {progressPercentage.toFixed(1)}% complete
                          </p>
                        </div>
                      </div>

                      {/* Progress Ring */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Progress</span>
                          <span className="text-sm text-muted-foreground">
                            ${(goal.target - progress.current).toLocaleString()} remaining
                          </span>
                        </div>
                        <Progress 
                          value={progressPercentage} 
                          className="h-3 rounded-full"
                        />
                      </div>

                      {/* AI Insights */}
                      <div className="bg-muted/30 rounded-xl p-4">
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-sm">AI</span>
                          </div>
                          <div className="text-sm">
                            {progress.current >= goal.target ? (
                              <p className="text-green-600 font-medium">
                                🎉 Congratulations! You've reached your goal!
                              </p>
                            ) : progressPercentage >= 80 ? (
                              <p className="text-green-600">
                                You're almost there! Just ${(goal.target - progress.current).toLocaleString()} more to go.
                              </p>
                            ) : progressPercentage >= 50 ? (
                              <p className="text-blue-600">
                                Great progress! You're halfway to your goal. 
                                {progress.daysLeft > 0 && ` Try saving $${Math.ceil((goal.target - progress.current) / (progress.daysLeft / 30))} per month.`}
                              </p>
                            ) : progress.daysLeft <= 30 && progress.daysLeft > 0 ? (
                              <p className="text-orange-600">
                                Time is running short! You need to save ${Math.ceil((goal.target - progress.current) / (progress.daysLeft / 30))} per month to reach your goal.
                              </p>
                            ) : (
                              <p className="text-muted-foreground">
                                Start saving consistently to reach your goal. 
                                {progress.daysLeft > 0 && ` Aim for $${Math.ceil((goal.target - progress.current) / (progress.daysLeft / 30))} per month.`}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="text-6xl mb-4">🎯</div>
              <h3 className="mb-2">No budget goals yet</h3>
              <p className="text-muted-foreground mb-6">
                Create your first budget goal to start saving with purpose
              </p>
              <Button
                onClick={() => setIsDialogOpen(true)}
                className="rounded-xl"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Goal
              </Button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}