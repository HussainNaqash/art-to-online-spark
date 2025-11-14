import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Address = () => {
  const navigate = useNavigate();
  const [sameAsPermanent, setSameAsPermanent] = useState(false);

  const handleBack = () => {
    navigate("/profile/personal");
  };

  const handleContinue = () => {
    navigate("/profile/education");
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl">
        <div className="mb-6">
          <div className="text-sm text-muted-foreground mb-2">Step 2 of 6</div>
          <h1 className="text-3xl font-bold mb-2">Address Information</h1>
          <p className="text-muted-foreground">
            Provide your current and permanent address details.
          </p>
        </div>

        <Card className="p-8">
          <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); handleContinue(); }}>
            <div>
              <h3 className="text-lg font-semibold mb-4">Permanent Address</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="permanentAddress">Address</Label>
                  <Input
                    id="permanentAddress"
                    placeholder="123 Royal Street, Blue Area"
                    defaultValue="123 Royal Street, Blue Area"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="province">Province</Label>
                    <Input
                      id="province"
                      placeholder="Punjab"
                      defaultValue="Punjab"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="district">District</Label>
                    <Input
                      id="district"
                      placeholder="Lahore"
                      defaultValue="Lahore"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City/Town</Label>
                    <Input
                      id="city"
                      placeholder="Lahore"
                      defaultValue="Lahore"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="postalCode">Postal Code</Label>
                    <Input
                      id="postalCode"
                      placeholder="54000"
                      defaultValue="54000"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t">
              <h3 className="text-lg font-semibold mb-4">Current Address</h3>
              <div className="flex items-center space-x-2 mb-4">
                <Checkbox
                  id="sameAddress"
                  checked={sameAsPermanent}
                  onCheckedChange={(checked) => setSameAsPermanent(checked as boolean)}
                />
                <label
                  htmlFor="sameAddress"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Same as permanent address
                </label>
              </div>

              {!sameAsPermanent && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentAddress">Address</Label>
                    <Input
                      id="currentAddress"
                      placeholder="Enter current address"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="currentProvince">Province</Label>
                      <Input
                        id="currentProvince"
                        placeholder="Enter province"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="currentDistrict">District</Label>
                      <Input
                        id="currentDistrict"
                        placeholder="Enter district"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="currentCity">City/Town</Label>
                      <Input
                        id="currentCity"
                        placeholder="Enter city"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="currentPostalCode">Postal Code</Label>
                      <Input
                        id="currentPostalCode"
                        placeholder="Enter postal code"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-6 border-t">
              <div className="space-y-2">
                <Label htmlFor="alternateContact">Alternate Contact Number (Optional)</Label>
                <Input
                  id="alternateContact"
                  placeholder="e.g., +923XX-XXXXXXX"
                  className="max-w-md"
                />
              </div>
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

export default Address;
