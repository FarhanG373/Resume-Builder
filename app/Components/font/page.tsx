'use client';
import { Select, TextField, SelectOptions } from 'mfg-ui-components';
import React from 'react';

const Font = ({ handleFontsChange, fontSelection }: any) => {

  return (
    <>
      <TextField
        Type="input"
        SubType="number"
        LabelName="Main Font Size"
        onChange={(e) => handleFontsChange({ fontSize: e.target.value })}
        defaultValue="16"
      />

      {/* Load fonts once */}
     

      {/* Dropdown */}
      <Select onChange={(e) => handleFontsChange({ fontFamily: e.target.value })}>
        {fontSelection?.map((font: any) => (
          <SelectOptions
            key={font.family}  // 🟢 Safe unique key
            optionValue={font.family}
            optionLabel={font.family}
            selectOptionStyle={{ fontFamily: font.family }}
          />
        ))}
      </Select>
    </>
  );
};

export default Font;
