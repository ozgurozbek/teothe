"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function VedalkenContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Vedalken"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/vedalken.png"}
              alt={"A blue-skinned humanoid with smooth features and an elongated head."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Vedalken",
                text: [
                  "Vedalken are blue-skinned humanoids with smooth features, elongated heads, and generally slender builds. Their skin ranges from pale blue to deeper shades, and some have fin-like or membrane structures around the ears. Their physiology has an amphibious aspect, allowing them to remain underwater for extended periods.",
                  "Vedalken are associated with intellectual pursuits, careful analysis, and the mastery of specialised disciplines. Their traditions place importance on learning, research, and precision, and their societies often recognise skill and knowledge as important achievements.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Physiology",
                level: 2,
                text: [
                  "Vedalken are usually tall and slender, with smooth blue skin and facial features that differ from humans and elves. Their heads may appear elongated, and their ears can include fin-like structures. Their amphibious physiology allows them to hold their breath for a prolonged period, giving them an unusual ability to function in both aquatic and terrestrial environments.",
                  "Their physical appearance and physiology distinguish them from other humanoids, while their intellectual traditions shape many aspects of their communities. Study and technical skill are recurring areas of emphasis, although an individual vedalken's interests and occupation can vary.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Culture and Traditions",
                level: 2,
                text: [
                  "Vedalken communities place high value on learning, experimentation, and the refinement of specialised knowledge. Education and work are often organised around disciplines, and careful evaluation of results is an important part of their traditions. Their culture can include scholars, artisans, researchers, and other specialists.",
                  "Their amphibious nature, blue appearance, and focus on intellectual mastery are recurring features of vedalken identity. Their beliefs, occupations, and forms of social organisation differ between communities, and no single institution or political arrangement defines all vedalken.",
                ],
              }}
            />
          </Col>
        </Row>
        <Button href="/species">
          <span>
            See All Species <DoubleRightOutlined />
          </span>
        </Button>
      </Card>
    </section>
  );
}
