import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Experience = () => {
  const navigate = useNavigate();
  const [hasNoExperience, setHasNoExperience] = useState(false);
  const [experiences, setExperiences] = useState([1]);

  const handleBack = () => {
    navigate("/profile/certifications");
  };

  const handleContinue = () => {
    navigate("/profile/overview");
  };

  const addExperience = () => {
    setExperiences([...experiences, experiences.length + 1]);
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl">
        <div className="mb-6">
          <div className="text-sm text-muted-foreground mb-2">Step 5 of 6</div>
          <h1 className="text-3xl font-bold mb-2">Experience Information</h1>
          <p className="text-muted-foreground">
            Detail your professional work history and achievements.
          </p>
        </div>

        <Card className="p-8">
          <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); handleContinue(); }}>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="noExperience"
                checked={hasNoExperience}
                onCheckedChange={(checked) => setHasNoExperience(checked)}
              />
              <label
                htmlFor="noExperience"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                I have no prior work experience
              </label>
            </div>

            {!hasNoExperience && (
              <>
                {experiences.map((exp, index) => (
                  <div key={exp} className={index > 0 ? "pt-6 border-t" : ""}>
                    <h3 className="text-lg font-semibold mb-4">Experience {exp}</h3>
                    <div className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor={`jobTitle${exp}`}>Job Title</Label>
                          <Input
                            id={`jobTitle${exp}`}
                            placeholder="e.g., Senior Frontend Developer"
                            defaultValue={index === 0 ? "Senior Frontend Developer" : ""}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`organization${exp}`}>Organization</Label>
                          <Input
                            id={`organization${exp}`}
                            placeholder="e.g., Innovate Solutions Pvt. Ltd."
                            defaultValue={index === 0 ? "Innovate Solutions Pvt. Ltd." : ""}
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor={`employmentType${exp}`}>Employment Type</Label>
                          <Input
                            id={`employmentType${exp}`}
                            placeholder="e.g., Full-time"
                            defaultValue={index === 0 ? "Full-time" : ""}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`duration${exp}`}>Duration</Label>
                          <Input
                            id={`duration${exp}`}
                            placeholder="e.g., 2020-01-15 to 2023-08-31"
                            defaultValue={index === 0 ? "2020-01-15 to 2023-08-31" : ""}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`responsibilities${exp}`}>
                          Key Responsibilities & Achievements
                        </Label>
                        <Textarea
                          id={`responsibilities${exp}`}
                          placeholder="Describe your main duties and accomplishments in this role"
                          rows={4}
                          defaultValue={
                            index === 0
                              ? "• Led a team of 5 developers in building scalable web applications\n• Improved application performance by 40%\n• Implemented modern React architecture and best practices"
                              : ""
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <Button
                  type="button"
                  variant="outline"
                  onClick={addExperience}
                  className="w-full"
                >
                  + Add Another Experience
                </Button>
              </>
            )}

            <div className="pt-6 border-t">
              <h3 className="text-lg font-semibold mb-4">
                Upload CV/Resume
              </h3>
              <div className="space-y-2">
                <Label htmlFor="cvUpload">Upload your latest CV/Resume (PDF)</Label>
                <Input
                  id="cvUpload"
                  type="file"
                  accept=".pdf"
                />
                <p className="text-xs text-muted-foreground">
                  Please upload your most recent CV in PDF format (max 5MB)
                </p>
              </div>
            </div>

            <div className="flex justify-between gap-4 pt-6 border-t">
              <Button type="button" variant="outline" onClick={handleBack}>
                Back
              </Button>
              <Button type="submit">
                Save & Continue
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Experience;
