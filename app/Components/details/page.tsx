import { TextField, TextEditor, Label } from "mfg-ui-components";
export default function Details({ onDataChange }: any) {
  const handleImage = (e: any) => {
    const file = e.target.files[0];
    if (!file) return;

    onDataChange({
      image: file,
      imagePreview: URL.createObjectURL(file),
    });
  };
  const handleAddressSave = (content: string) => {
    console.log("Saved content from editor:", content);
    onDataChange({ address: content });
    // send to API or save in state
  };
  const handleAboutSave = (content: string) => {
    console.log("Saved content from editor:", content);
    onDataChange({ about: content });
    // send to API or save in state
  };
  return (
    <div>
      <TextField
        Type="input"
        SubType="text"
        LabelName="Name"
        onChange={(e) => onDataChange({ name: e.target.value })}
      />
      <TextField
        Type="input"
        SubType="text"
        LabelName="Email"
        onChange={(e) => onDataChange({ email: e.target.value })}
      />
      <TextField
        Type="input"
        SubType="text"
        LabelName="designation"
        onChange={(e) => onDataChange({ designation: e.target.value })}
      />
      <TextField
        Type="input"
        SubType="file"
        LabelName="Upload Image"
        onChange={handleImage}
      />
      <Label>Address</Label>
      <TextEditor onClick={handleAddressSave} />
      <TextField
        Type="input"
        SubType="text"
        LabelName="Phone"
        onChange={(e) => onDataChange({ phone: e.target.value })}
      />
      <TextField
        Type="input"
        SubType="date"
        LabelName="Date of Birth"
        onChange={(e) => onDataChange({ dob: e.target.value })}
      />
      <Label>About</Label>
      <TextEditor onClick={handleAboutSave} />
      <TextField
        Type="input"
        SubType="text"
        LabelName="Language"
        onChange={(e) => onDataChange({ language: e.target.value })}
      />
      <TextField
        Type="input"
        SubType="text"
        LabelName="Skills"
        onChange={(e) => onDataChange({ skills: e.target.value })}
      />
      <TextField
        Type="input"
        SubType="text"
        LabelName="Experience"
        onChange={(e) => onDataChange({ experience: e.target.value })}
      />
      <TextField
        Type="input"
        SubType="text"
        LabelName="Education"
        onChange={(e) => onDataChange({ education: e.target.value })}
      />
    </div>
  );
}
