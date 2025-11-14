import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Download, Edit, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProfileOverview = () => {
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate("/profile/personal");
  };

  const handleDownloadPDF = () => {
    // Implementation for PDF download
    alert("PDF download functionality will be implemented");
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl">
        <div className="mb-6">
          <div className="text-sm text-muted-foreground mb-2">Step 6 of 6</div>
          <h1 className="text-3xl font-bold mb-2">My Profile Overview</h1>
          <p className="text-muted-foreground">
            Review your complete profile information.
          </p>
        </div>

        <Card className="p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <span className="text-lg font-semibold">Profile Complete</span>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={handleEdit}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
              <Button onClick={handleDownloadPDF}>
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>

          <Separator className="my-6" />

          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-muted-foreground">Full Name:</span>
                  <p className="mt-1">John Doe</p>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Email Address:</span>
                  <p className="mt-1">john.doe@example.com</p>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Father's Name:</span>
                  <p className="mt-1">Michael Doe</p>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">CNIC Number:</span>
                  <p className="mt-1">42101-1234567-8</p>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Date of Birth:</span>
                  <p className="mt-1">1990-05-15</p>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Gender:</span>
                  <p className="mt-1">Male</p>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Nationality:</span>
                  <p className="mt-1">Pakistani</p>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Religion:</span>
                  <p className="mt-1">Islam</p>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Marital Status:</span>
                  <p className="mt-1">Single</p>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Contact Number:</span>
                  <p className="mt-1">+92 300 1234567</p>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h2 className="text-xl font-semibold mb-4">Address Information</h2>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-muted-foreground">Permanent Address:</span>
                  <p className="mt-1">123 Royal Street, Blue Area</p>
                  <p className="mt-1">Lahore, Punjab 54000</p>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Current Address:</span>
                  <p className="mt-1">Same as permanent address</p>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h2 className="text-xl font-semibold mb-4">Educational Background</h2>
              <div className="space-y-4 text-sm">
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h3 className="font-semibold mb-2">Bachelor's Degree</h3>
                  <div className="grid md:grid-cols-2 gap-2">
                    <p><span className="text-muted-foreground">Institution:</span> UET Lahore</p>
                    <p><span className="text-muted-foreground">Year:</span> 2022</p>
                    <p><span className="text-muted-foreground">CGPA:</span> 3.8/4.0</p>
                  </div>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h3 className="font-semibold mb-2">Intermediate (12th Grade)</h3>
                  <div className="grid md:grid-cols-2 gap-2">
                    <p><span className="text-muted-foreground">Board:</span> BISE Lahore</p>
                    <p><span className="text-muted-foreground">Year:</span> 2018</p>
                    <p><span className="text-muted-foreground">Marks:</span> 80%</p>
                  </div>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h3 className="font-semibold mb-2">Matric (10th Grade)</h3>
                  <div className="grid md:grid-cols-2 gap-2">
                    <p><span className="text-muted-foreground">Board:</span> BISE Lahore</p>
                    <p><span className="text-muted-foreground">Year:</span> 2016</p>
                    <p><span className="text-muted-foreground">Marks:</span> 85%</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h2 className="text-xl font-semibold mb-4">Certifications</h2>
              <div className="space-y-4 text-sm">
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h3 className="font-semibold mb-2">Project Management Professional (PMP)</h3>
                  <div className="grid md:grid-cols-2 gap-2">
                    <p><span className="text-muted-foreground">Institution:</span> Project Management Institute (PMI)</p>
                    <p><span className="text-muted-foreground">Year:</span> 2023</p>
                  </div>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h3 className="font-semibold mb-2">Certified Public Accountant (CPA)</h3>
                  <div className="grid md:grid-cols-2 gap-2">
                    <p><span className="text-muted-foreground">Institution:</span> Sukkur IBA University</p>
                    <p><span className="text-muted-foreground">Year:</span> 2022</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h2 className="text-xl font-semibold mb-4">Professional Experience</h2>
              <div className="space-y-4 text-sm">
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h3 className="font-semibold mb-2">Senior Frontend Developer</h3>
                  <p className="text-muted-foreground mb-2">Innovate Solutions Pvt. Ltd. • Full-time</p>
                  <p className="text-muted-foreground mb-2">2020-01-15 to 2023-08-31</p>
                  <p className="mt-2">Developed scalable and responsive applications using React and TypeScript.</p>
                </div>
              </div>
              <p className="mt-4 text-sm">
                <span className="font-medium text-muted-foreground">Total Experience:</span> 5 years, 4 months
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-4 pt-8 mt-8 border-t">
            <Button variant="outline" size="lg" onClick={() => navigate("/dashboard")}>
              Go to Dashboard
            </Button>
            <Button size="lg" onClick={() => navigate("/applications")}>
              View Applications
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ProfileOverview;
