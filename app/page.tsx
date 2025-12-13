"use client";
import {
  Accordian,
  Card,
  FlexWrap,
  Flex,
  Wrapper,
  Button,
} from "mfg-ui-components";
import { useState, useEffect } from "react";
import Details from "./Components/details/page";
import Preview from "./Components/preview/page";
import Colors from "./Components/colors/pages";
import Fonts from "./Components/font/page";
import LayoutAlign from "./Components/layoutAlign/page";

export default function Home() {
  const [detailsData, setDetailsData] = useState({});
  const [colors, setColors] = useState({});
  const [fonts, setFonts] = useState({});
  const [layout, setLayout] = useState({});
  const [googleFonts, setGoogleFonts] = useState([]);
const [loading, setLoading] = useState(false);
  const handleDetailsChange = (value: any) => {
    setDetailsData((prev: any) => ({ ...prev, ...value }));
  };

  const handleColorsChange = (value: number) => {
    setColors((prev: any) => ({ ...prev, ...value }));
  };

  const handleFontsChange = (value: any) => {
    setFonts((prev: any) => ({ ...prev, ...value }));
  };
  const onLayoutChange = (value: any) => {
    setLayout((prev: any) => ({ ...prev, ...value }));
  };
  const fet = async () => {
    setLoading(true);
    const res = await fetch(`https://www.googleapis.com/webfonts/v1/webfonts?key=${process.env.NEXT_PUBLIC_FONT_API_KEY}`);
    const data = await res.json();
    setGoogleFonts(data.items);
    setLoading(false);
} 
    console.log(process.env.NEXT_PUBLIC_FONT_API_KEY);
    
  useEffect(() => {
    fet();
  }, []);

  const accordianData = [
    {
      title: "Add your details",
      content: <Details onDataChange={handleDetailsChange} />,
    },
    {
      title: "Choose Colors",
      content: <Colors handleColorsChange={handleColorsChange} />,
    },
    {
      title: "Choose Fonts",
      content: <Fonts handleFontsChange={handleFontsChange} fontSelection={googleFonts}/>,
    },
    {
      title: "Layout Align",
      content: <LayoutAlign onLayoutChange={onLayoutChange}/>,
    },
  ];

  return (
    <main className="main-content">
      <Wrapper wrapClass="fluidWrap">
        <FlexWrap FlexWrap="wrap">
          <Flex FlexWidth="col-4">
            <Card
              CardCustomClass="cutomHeight"
              cardHeading="Add your details"
              cardBodyChildren={
                <>
                  <Accordian
                    title={accordianData.map(({ title }) => [title])}
                    content={accordianData.map(({ content }) => [content])}
                  />
                </>
              }
            />
          </Flex>

          <Flex FlexWidth="col-8">
            <Card
              CardCustomClass="cutomHeight"
              cardHeading="Preview"
              cardFooterChildren={  <Button onClick={() => window.print()}>Preview</Button>}
              cardBodyChildren={
                <Preview data={detailsData} colors={colors} fonts={fonts} layout={layout} fontFamily={googleFonts}/>
              }
              CardBodyId={`print-area`}
            />
          </Flex>
        </FlexWrap>
      </Wrapper>
    </main>
  );
}
