import { TextField } from "mfg-ui-components";
import React from "react";

const Colors = ({ handleColorsChange }: any) => {
  return (
    <div>
      <TextField
        Type="input"
        SubType="color"
        LabelName="Background Color"
        onChange={(e) => handleColorsChange({ mainColor: e.target.value })}
      />
      <TextField
        Type="input"
        SubType="color"
        LabelName="Font Color"
        onChange={(e) => handleColorsChange({ fontColor: e.target.value })}
      />
    </div>
  );
};

export default Colors;
