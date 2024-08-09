import { Button, Label, TextInput } from "flowbite-react";

function ChangePassword() {
  return (
    <div>
      <h1 className="text-2xl my-2 ">Change Password</h1>
      <form className="border p-3 rounded-md">
        <div className="max-w-md">
          <div className="mb-2 block">
            <Label htmlFor="oldpass" value="Old Password" />
          </div>
          <TextInput
            id="oldpass"
            type="password"
            value="qqqqqqqqqqq"
            required
          />
        </div>

        <div className="max-w-md">
          <div className="mb-2 block">
            <Label htmlFor="newpass" value="New Password" />
          </div>
          <TextInput id="newpass" type="password" required />
        </div>

        <div className="max-w-md">
          <div className="mb-2 block">
            <Label htmlFor="confirmPass" value="Confirm Password" />
          </div>
          <TextInput id="confirmPass" type="password" required />
        </div>
        <Button className="w-[100%] h-10 ms-auto mt-3" gradientDuoTone="cyanToBlue">
        Save
      </Button>
      </form>
    </div>
  );
}

export default ChangePassword;
