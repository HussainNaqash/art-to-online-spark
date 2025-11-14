import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Certifications = () => {
  const navigate = useNavigate();
  const [certifications, setCertifications] = useState([1, 2]);

  const handleBack = () => {
    navigate("/profile/education");
  };

  const handleContinue = () => {
    navigate("/profile/experience");
  };

  const addCertification = () => {
    setCertifications([...certifications, certifications.length + 1]);
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl">
        <div className="mb-6">
          <div className="text-sm text-muted-foreground mb-2">Step 4 of 6</div>
          <h1 className="text-3xl font-bold mb-2">Certifications / Diploma</h1>
          <p className="text-muted-foreground">
            Add your academic and professional certifications or diplomas.
          </p>
        </div>

        <Card className="p-8">
          <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); handleContinue(); }}>
            {certifications.map((cert, index) => (
              <div key={cert} className={index > 0 ? "pt-6 border-t" : ""}>
                <h3 className="text-lg font-semibold mb-4">
                  Certification {cert}
                  {index === 0 && ": Project Management Professional (PMP)"}
                  {index === 1 && ": Certified Public Accountant (CPA)"}
                </h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor={`certTitle${cert}`}>Certification Title</Label>
                    <Input
                      id={`certTitle${cert}`}
                      placeholder="e.g., Project Management Professional (PMP)"
                      defaultValue={
                        index === 0 ? "Project Management Professional (PMP)" :
                        index === 1 ? "Certified Public Accountant (CPA)" : ""
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`certInstitution${cert}`}>Institution</Label>
                    <Input
                      id={`certInstitution${cert}`}
                      placeholder="e.g., Project Management Institute (PMI)"
                      defaultValue={
                        index === 0 ? "Project Management Institute (PMI)" :
                        index === 1 ? "Sukkur IBA University" : ""
                      }
                    />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor={`certFrom${cert}`}>Duration From</Label>
                      <Input
                        id={`certFrom${cert}`}
                        type="date"
                        defaultValue={
                          index === 0 ? "2022-01-15" :
                          index === 1 ? "2021-06-01" : ""
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`certTo${cert}`}>Duration To</Label>
                      <Input
                        id={`certTo${cert}`}
                        type="date"
                        defaultValue={
                          index === 0 ? "2023-01-15" :
                          index === 1 ? "2022-06-01" : ""
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`certYear${cert}`}>Year</Label>
                      <Input
                        id={`certYear${cert}`}
                        type="number"
                        placeholder="e.g., 2023"
                        defaultValue={
                          index === 0 ? "2023" :
                          index === 1 ? "2022" : ""
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`certDescription${cert}`}>
                      Description (Optional)
                    </Label>
                    <Textarea
                      id={`certDescription${cert}`}
                      placeholder="Brief description of the certification"
                      rows={3}
                      defaultValue={
                        index === 0 ? "Comprehensive certification in project management methodologies and best practices." :
                        index === 1 ? "Professional accounting certification focusing on financial reporting and auditing." : ""
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`certFile${cert}`}>
                      Upload Certificate (PDF/Image)
                    </Label>
                    <Input
                      id={`certFile${cert}`}
                      type="file"
                      accept=".pdf,.jpg,.png"
                    />
                  </div>
                </div>
              </div>
            ))}

            <Button
              type="button"
              variant="outline"
              onClick={addCertification}
              className="w-full"
            >
              + Add Another Certification
            </Button>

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

export default Certifications;
