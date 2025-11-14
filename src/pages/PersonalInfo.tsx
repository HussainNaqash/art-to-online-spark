import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Upload } from "lucide-react";

const PersonalInfo = () => {
  return (
    <DashboardLayout>
      <div className="max-w-5xl">
        <div className="mb-6">
          <div className="text-sm text-muted-foreground mb-2">Step 1 of 6</div>
          <h1 className="text-3xl font-bold mb-2">Personal Information</h1>
          <p className="text-muted-foreground">
            Enter your personal details as per CNIC.
          </p>
        </div>

        <Card className="p-8">
          <form className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  placeholder="John Doe"
                  defaultValue="John Doe"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fatherName">Father's Name</Label>
                <Input
                  id="fatherName"
                  placeholder="Michael Doe"
                  defaultValue="Michael Doe"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cnic">CNIC Number</Label>
                <Input
                  id="cnic"
                  placeholder="42101-1234567-8"
                  defaultValue="42101-1234567-8"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="dob">Date of Birth</Label>
                <Input id="dob" type="date" defaultValue="1990-05-15" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Input id="gender" placeholder="Male" defaultValue="Male" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nationality">Nationality</Label>
                <Input
                  id="nationality"
                  placeholder="Pakistani"
                  defaultValue="Pakistani"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="religion">Religion</Label>
                <Input id="religion" placeholder="Islam" defaultValue="Islam" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maritalStatus">Marital Status</Label>
                <Input
                  id="maritalStatus"
                  placeholder="Single"
                  defaultValue="Single"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact">Contact Number</Label>
                <Input
                  id="contact"
                  placeholder="+92 300 1234567"
                  defaultValue="+92 300 1234567"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="john.doe@example.com"
                defaultValue="john.doe@example.com"
                className="max-w-md"
              />
            </div>

            <div className="pt-6 border-t">
              <h3 className="text-lg font-semibold mb-4">
                Upload Passport Photo
              </h3>
              <div className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-8 max-w-sm bg-muted/30">
                <div className="w-32 h-40 bg-muted rounded-lg flex items-center justify-center mb-4">
                  <span className="text-sm text-muted-foreground">No Photo</span>
                </div>
                <Button variant="outline" size="sm">
                  <Upload className="w-4 h-4 mr-2" />
                  Choose File
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-end gap-4 pt-6">
              <Button 
                type="button" 
                variant="outline" 
                size="lg"
                onClick={() => window.location.href = '/dashboard'}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                size="lg"
                onClick={() => window.location.href = '/profile/address'}
              >
                Save & Continue
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default PersonalInfo;
