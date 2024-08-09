import { Select, Label, TextInput, Button } from "flowbite-react";
import { HiMail } from "react-icons/hi";

function EditProfile() {
  return (
    <div>
      <h1 className="text-2xl mb-2">Edit Profile</h1>
      <form className="border p-3 rounded-md">
        <div className="mb-5 w-full">
          <div className="mb-2 block">
            <Label htmlFor="Name" value="Your Name" />
          </div>
          <TextInput
            id="Name"
            type="text"
            className=""
            placeholder="Enter Your Full Name"
            required
          />
        </div>

        <div className="w-full mb-5">
          <div className="mb-2 block">
            <Label htmlFor="email4" value="E-Mail" />
          </div>
          <TextInput
            id="email"
            type="email"
            icon={HiMail}
            value="MahmoudQedais@gmail.com"
            required
          />
        </div>

        <div className="w-full mb-5">
          <div className="mb-2 block">
            <Label htmlFor="Governorates" value="Select your Governorate" />
          </div>
          <Select id="Governorates" required>
            <option>Aswan</option>
            <option>Luxor</option>
            <option>Qena</option>
            <option>Alexandria</option>
          </Select>
        </div>

        <div className="w-full mb-5">
          <div className="mb-2 block">
            <Label htmlFor="Adress" value="Adress" />
          </div>
          <TextInput
            id="Adress"
            type="text"
            placeholder="Enter Your Adress"
            required
          />
        </div>

        <div className="w-full">
          <div className="mb-2 block">
            <Label htmlFor="Phone" value="Phone" />
          </div>
          <TextInput id="Phone" type="text" placeholder="02" required />
        </div>
        <Button className="w-[100%] h-10 ms-auto mt-3" gradientDuoTone="cyanToBlue">
        Save
      </Button>
      </form>
    </div>
  );
}

export default EditProfile;
