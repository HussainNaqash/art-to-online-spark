import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Upload } from "lucide-react";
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
                onCheckedChange={(checked) => setHasNoExperience(checked as boolean)}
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
                        <Label htmlFor={`responsibilities${exp}`}>Responsibilities</Label>
                        <Textarea
                          id={`responsibilities${exp}`}
                          placeholder="Describe your key responsibilities and achievements..."
                          rows={4}
                          defaultValue={
                            index === 0
                              ? "- Developed scalable and responsive applications using React and TypeScript.\n- Collaborated with UI/UX designers to translate wireframes into pixel-perfect user interfaces.\n- Optimized application performance and improved loading times by 20%."
                              : ""
                          }
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`skills${exp}`}>Skills</Label>
                        <Input
                          id={`skills${exp}`}
                          placeholder="e.g., React, TypeScript, JavaScript"
                          defaultValue={index === 0 ? "React, TypeScript, JavaScript" : ""}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`expDocs${exp}`}>Supporting Documents</Label>
                        <div className="border-2 border-dashed rounded-lg p-6 text-center bg-muted/30">
                          <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground mb-3">
                            Drag & drop files here, or click to upload
                          </p>
                          <Button type="button" variant="outline" size="sm">
                            <Upload className="w-4 h-4 mr-2" />
                            Browse Files
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="pt-6 border-t">
                  <Button type="button" variant="outline" onClick={addExperience}>
                    + Add Another Experience
                  </Button>
                </div>

                <div className="pt-6 border-t">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Total Experience</Label>
                      <Input
                        placeholder="e.g., 5 years, 4 months"
                        defaultValue="5 years, 4 months"
                        readOnly
                        className="max-w-xs"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="resume">Upload your CV/Resume</Label>
                      <div className="border-2 border-dashed rounded-lg p-6 text-center bg-muted/30 max-w-md">
                        <div className="text-sm text-muted-foreground mb-3">
                          Resume Preview
                        </div>
                        <Input
                          id="resume"
                          type="file"
                          accept=".pdf,.doc,.docx"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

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

export default Experience;
