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
                  <p className="mt-1">123 Royal Street, Blue Area, Lahore, Punjab, 54000</p>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Current Address:</span>
                  <p className="mt-1">123 Royal Street, Blue Area, Lahore, Punjab, 54000</p>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h2 className="text-xl font-semibold mb-4">Education</h2>
              <div className="space-y-4 text-sm">
                <div>
                  <span className="font-medium text-muted-foreground">Bachelor's Degree:</span>
                  <p className="mt-1">Computer Science - Punjab University (2022)</p>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Intermediate:</span>
                  <p className="mt-1">Pre-Engineering - Govt. College (2018)</p>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Matric:</span>
                  <p className="mt-1">Science - Govt. High School (2016)</p>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h2 className="text-xl font-semibold mb-4">Certifications</h2>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-medium">Project Management Professional (PMP)</p>
                  <p className="text-muted-foreground">Project Management Institute (PMI) - 2023</p>
                </div>
                <div>
                  <p className="font-medium">Certified Public Accountant (CPA)</p>
                  <p className="text-muted-foreground">Sukkur IBA University - 2022</p>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h2 className="text-xl font-semibold mb-4">Work Experience</h2>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-medium">Senior Frontend Developer</p>
                  <p className="text-muted-foreground">Innovate Solutions Pvt. Ltd. (2020-01-15 to 2023-08-31)</p>
                  <p className="mt-2 text-muted-foreground">
                    Led a team of 5 developers in building scalable web applications. Improved application performance by 40%.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ProfileOverview;
