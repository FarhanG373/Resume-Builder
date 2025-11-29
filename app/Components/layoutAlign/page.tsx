import { TextField, Select, SelectOptions } from 'mfg-ui-components'
import React from 'react'

const LayoutAlign = ({ onLayoutChange }: any) => {
  return (
    <div>
      <Select
        onChange={(e) => onLayoutChange({ direction: e.target.value })}
      >
        <SelectOptions optionValue="column" optionLabel="Column" />
        <SelectOptions optionValue="row" optionLabel="Row" />
        <SelectOptions optionValue="row-reverse" optionLabel="Row Reverse" />
        <SelectOptions optionValue="column-reverse" optionLabel="Column Reverse" />
        <SelectOptions optionValue="" optionLabel="None" />

      </Select>
    </div>
  )
}

export default LayoutAlign