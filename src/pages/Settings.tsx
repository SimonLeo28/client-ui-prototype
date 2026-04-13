import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Factory, Bell, Shield, Monitor, Save } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const productionLines = ["Line 1", "Line 2", "Line 3", "Line 4", "Line 5", "Line 6", "Line 7"];

const Settings = () => {
  const [plantName, setPlantName] = useState("Saatvik Solutions Pvt. Ltd.");
  const [plantCode, setPlantCode] = useState("SSPVT-001");
  const [shiftDuration, setShiftDuration] = useState("8");
  const [defaultLine, setDefaultLine] = useState("Line 1");
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState("30");
  const [batchNotifications, setBatchNotifications] = useState(true);
  const [alertOnPause, setAlertOnPause] = useState(true);
  const [alertOnComplete, setAlertOnComplete] = useState(true);
  const [lowEfficiencyAlert, setLowEfficiencyAlert] = useState(true);
  const [efficiencyThreshold, setEfficiencyThreshold] = useState("75");
  const [enabledLines, setEnabledLines] = useState<Record<string, boolean>>(
    Object.fromEntries(productionLines.map((l) => [l, true]))
  );

  const handleSave = () => {
    toast.success("Settings saved successfully");
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6 max-w-4xl">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground text-sm mt-1">Configure plant, notifications, and display preferences</p>
        </div>

        <Tabs defaultValue="general" className="space-y-4">
          <TabsList className="bg-card border border-border/50">
            <TabsTrigger value="general" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
              <Factory className="w-4 h-4 mr-2" /> General
            </TabsTrigger>
            <TabsTrigger value="notifications" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
              <Bell className="w-4 h-4 mr-2" /> Notifications
            </TabsTrigger>
            <TabsTrigger value="lines" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
              <Shield className="w-4 h-4 mr-2" /> Production Lines
            </TabsTrigger>
            <TabsTrigger value="display" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
              <Monitor className="w-4 h-4 mr-2" /> Display
            </TabsTrigger>
          </TabsList>

          {/* General */}
          <TabsContent value="general">
            <Card className="card-industrial">
              <CardHeader>
                <CardTitle className="text-lg">Plant Information</CardTitle>
                <CardDescription>Basic details about your manufacturing plant</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Plant Name</Label>
                    <Input value={plantName} onChange={(e) => setPlantName(e.target.value)} className="bg-muted border-border/50" />
                  </div>
                  <div className="space-y-2">
                    <Label>Plant Code</Label>
                    <Input value={plantCode} onChange={(e) => setPlantCode(e.target.value)} className="bg-muted border-border/50" />
                  </div>
                  <div className="space-y-2">
                    <Label>Default Shift Duration (hours)</Label>
                    <Select value={shiftDuration} onValueChange={setShiftDuration}>
                      <SelectTrigger className="bg-muted border-border/50">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {["6", "8", "10", "12"].map((h) => (
                          <SelectItem key={h} value={h}>{h} hours</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Default Production Line</Label>
                    <Select value={defaultLine} onValueChange={setDefaultLine}>
                      <SelectTrigger className="bg-muted border-border/50">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {productionLines.map((l) => (
                          <SelectItem key={l} value={l}>{l}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications">
            <Card className="card-industrial">
              <CardHeader>
                <CardTitle className="text-lg">Notification Preferences</CardTitle>
                <CardDescription>Control which alerts and notifications you receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Batch Status Notifications</p>
                    <p className="text-xs text-muted-foreground">Get notified when a batch changes status</p>
                  </div>
                  <Switch checked={batchNotifications} onCheckedChange={setBatchNotifications} />
                </div>
                <Separator className="bg-border/50" />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Alert on Pause</p>
                    <p className="text-xs text-muted-foreground">Receive alert when a production line is paused</p>
                  </div>
                  <Switch checked={alertOnPause} onCheckedChange={setAlertOnPause} />
                </div>
                <Separator className="bg-border/50" />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Alert on Complete</p>
                    <p className="text-xs text-muted-foreground">Receive alert when a batch is completed</p>
                  </div>
                  <Switch checked={alertOnComplete} onCheckedChange={setAlertOnComplete} />
                </div>
                <Separator className="bg-border/50" />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Low Efficiency Alert</p>
                    <p className="text-xs text-muted-foreground">Alert when efficiency drops below threshold</p>
                  </div>
                  <Switch checked={lowEfficiencyAlert} onCheckedChange={setLowEfficiencyAlert} />
                </div>
                {lowEfficiencyAlert && (
                  <div className="space-y-2 pl-1">
                    <Label>Efficiency Threshold (%)</Label>
                    <Input type="number" value={efficiencyThreshold} onChange={(e) => setEfficiencyThreshold(e.target.value)} className="bg-muted border-border/50 w-32" />
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Production Lines */}
          <TabsContent value="lines">
            <Card className="card-industrial">
              <CardHeader>
                <CardTitle className="text-lg">Production Lines</CardTitle>
                <CardDescription>Enable or disable production lines</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {productionLines.map((line) => (
                  <div key={line} className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${enabledLines[line] ? "bg-success" : "bg-muted-foreground"}`} />
                      <p className="text-sm font-medium text-foreground">{line}</p>
                    </div>
                    <Switch
                      checked={enabledLines[line]}
                      onCheckedChange={(checked) => setEnabledLines((prev) => ({ ...prev, [line]: checked }))}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Display */}
          <TabsContent value="display">
            <Card className="card-industrial">
              <CardHeader>
                <CardTitle className="text-lg">Display Preferences</CardTitle>
                <CardDescription>Customize dashboard behavior and appearance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Auto-Refresh Dashboard</p>
                    <p className="text-xs text-muted-foreground">Automatically refresh metrics on the dashboard</p>
                  </div>
                  <Switch checked={autoRefresh} onCheckedChange={setAutoRefresh} />
                </div>
                {autoRefresh && (
                  <div className="space-y-2 pl-1">
                    <Label>Refresh Interval (seconds)</Label>
                    <Input type="number" value={refreshInterval} onChange={(e) => setRefreshInterval(e.target.value)} className="bg-muted border-border/50 w-32" />
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end">
          <Button variant="control" onClick={handleSave} className="gap-2">
            <Save className="w-4 h-4" /> Save Settings
          </Button>
        </div>
      </div>
    </AppLayout>
  );
};

export default Settings;
