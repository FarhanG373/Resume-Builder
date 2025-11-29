import { Button, Flex, FlexWrap, Paragraph } from "mfg-ui-components";
export default function Preview({ data, colors, fonts, layout, fontFamily }: any) {
  return (
    <>
      <link rel="stylesheet" href={`https://fonts.googleapis.com/css2?family=${fonts.fontFamily}&display=swap`} />
      <FlexWrap
        FlexWrap="wrap"
        FlexDirection={layout.direction === 'column' ? 'column' : layout.direction === 'row' ? 'row' : layout.direction === 'row-reverse' ? 'row-reverse' : layout.direction === 'column-reverse' ? 'column-reverse' : undefined}
        style={{
          backgroundColor: colors.mainColor,
          color: colors.fontColor,
          fontSize: fonts.fontSize + "px",
          fontFamily: fonts.fontFamily,
        }}
      >
        <Flex CustomClass="side" FlexWidth={layout.direction === '' ? 'full-col' : "col-4"} style={{display: layout.direction === '' ? 'flex' : 'block'}}>
          <div className="image">
            {data.imagePreview && (
              <img
                src={data.imagePreview}
                alt="Preview"
                style={{ width: "150px", height: "150px", objectFit: "cover", marginRight: layout.direction === '' ? '10px' : '0' }}
              />
            )}
          </div>
          <div>
          <h1>{data.name && data.name}</h1>
          <Paragraph>{data.email && data.email}</Paragraph>
          <Paragraph>{data.designation && data.designation}</Paragraph>
          <Paragraph>{data.phone && data.phone}</Paragraph>
          <Paragraph>{data.language && data.language}</Paragraph>
          <Paragraph>{data.dob && data.dob}</Paragraph>
          {data.address && (
            <Paragraph>
              <span dangerouslySetInnerHTML={{ __html: data.address }} />
            </Paragraph>
            )}
            </div>
        </Flex>
        <Flex CustomClass="mainContent" FlexWidth={layout.direction === '' ? 'full-col' : "col-8"}>
          {data.about && <h2>About Me</h2>}
          <Paragraph>
            <span dangerouslySetInnerHTML={{ __html: data.about }}></span>
          </Paragraph>

          {data.skills && <h2>Skills</h2>}
          <Paragraph>{data.skills}</Paragraph>
          {data.experience && <h2>Experience</h2>}
          <Paragraph>{data.experience}</Paragraph>
          {data.education && <h2>Education</h2>}
          <Paragraph>{data.education}</Paragraph>
        </Flex>
      </FlexWrap>
    </>
  );
}
