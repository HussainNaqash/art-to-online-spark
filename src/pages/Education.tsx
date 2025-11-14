import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Education = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/profile/address");
  };

  const handleContinue = () => {
    navigate("/profile/certifications");
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl">
        <div className="mb-6">
          <div className="text-sm text-muted-foreground mb-2">Step 3 of 6</div>
          <h1 className="text-3xl font-bold mb-2">Educational Information</h1>
          <p className="text-muted-foreground">
            Enter your academic background accurately.
          </p>
        </div>

        <Card className="p-8">
          <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); handleContinue(); }}>
            <div>
              <h3 className="text-lg font-semibold mb-4">Matric (10th Grade)</h3>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="matricDegree">Degree/Level</Label>
                    <Input
                      id="matricDegree"
                      placeholder="Matric"
                      defaultValue="Matric"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="matricInstitution">Institution Name</Label>
                    <Input
                      id="matricInstitution"
                      placeholder="e.g. Govt. High School"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="matricBoard">Board/University</Label>
                    <Input
                      id="matricBoard"
                      placeholder="e.g., BISE Lahore"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="matricYear">Year of Passing</Label>
                    <Input
                      id="matricYear"
                      placeholder="e.g., 2016"
                      type="number"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="matricMarks">Marks/CGPA</Label>
                    <Input
                      id="matricMarks"
                      placeholder="e.g., 85% or 3.5/4.0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="matricFile">Upload Degree/Certificate</Label>
                    <div className="flex gap-2">
                      <Input
                        id="matricFile"
                        type="file"
                        accept=".pdf,.jpg,.png"
                        className="flex-1"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t">
              <h3 className="text-lg font-semibold mb-4">Intermediate (12th Grade)</h3>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="interDegree">Degree/Level</Label>
                    <Input
                      id="interDegree"
                      placeholder="Intermediate"
                      defaultValue="Intermediate"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="interInstitution">Institution Name</Label>
                    <Input
                      id="interInstitution"
                      placeholder="e.g., Punjab College"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="interBoard">Board/University</Label>
                    <Input
                      id="interBoard"
                      placeholder="e.g., BISE Lahore"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="interYear">Year of Passing</Label>
                    <Input
                      id="interYear"
                      placeholder="e.g., 2018"
                      type="number"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="interMarks">Marks/CGPA</Label>
                    <Input
                      id="interMarks"
                      placeholder="e.g., 80% or 3.2/4.0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="interFile">Upload Degree/Certificate</Label>
                    <Input
                      id="interFile"
                      type="file"
                      accept=".pdf,.jpg,.png"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t">
              <h3 className="text-lg font-semibold mb-4">Bachelor's Degree</h3>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bachelorDegree">Degree/Level</Label>
                    <Input
                      id="bachelorDegree"
                      placeholder="Bachelor"
                      defaultValue="Bachelor"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bachelorInstitution">Institution Name</Label>
                    <Input
                      id="bachelorInstitution"
                      placeholder="e.g., University of Engineering & Technology"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bachelorUniversity">Board/University</Label>
                    <Input
                      id="bachelorUniversity"
                      placeholder="e.g., UET Lahore"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bachelorYear">Year of Passing</Label>
                    <Input
                      id="bachelorYear"
                      placeholder="e.g., 2022"
                      type="number"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bachelorMarks">Marks/CGPA</Label>
                    <Input
                      id="bachelorMarks"
                      placeholder="e.g., 3.8/4.0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bachelorFile">Upload Degree/Certificate</Label>
                    <Input
                      id="bachelorFile"
                      type="file"
                      accept=".pdf,.jpg,.png"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t">
              <Button type="button" variant="outline">
                + Add Another Qualification
              </Button>
            </div>

            <div className="flex items-center justify-end gap-4 pt-6">
              <Button type="button" variant="outline" size="lg" onClick={handleBack}>
                Back
              </Button>
              <Button type="submit" size="lg">Save & Continue</Button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Education;
