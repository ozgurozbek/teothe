"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function SatyrContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Satyr"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/satyr.png"}
              alt={"A fey humanoid with goat-like legs, horns, and pointed ears."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Satyr",
                text: [
                  "Satyrs are fey humanoids with the upper body and face of a person and the legs, hooves, and often horns of a goat. Their features include pointed ears and furred lower limbs, while horn shape, hair, and other details vary. Their bodies are adapted to movement across uneven natural terrain.",
                  "Satyrs are closely associated with fey magic and with music, dance, performance, and celebration. Their cultural traditions often include pipes, flutes, song, feasting, and communal gatherings. These customs are recurring elements of satyr culture, though the particular forms of celebration differ between groups.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Fey Nature",
                level: 2,
                text: [
                  "A satyr's upper body is humanoid, while the lower body has the legs and cloven hooves of a goat. Many have horns, and their appearance may include fur, pointed ears, and other features associated with fey beings. Their agility and sure footing are suited to moving through woodland and rough terrain.",
                  "Their fey nature is reflected in a supernatural resilience to certain magical effects. Music and performance are also strongly associated with satyrs, and instruments such as pipes are recurring cultural objects. Their physical form and inherited magic distinguish them from ordinary humanoids.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Culture and Traditions",
                level: 2,
                text: [
                  "Satyr communities maintain traditions of music, dance, feasting, and performance. Some groups travel, while others live in settled communities. Festivals and gatherings provide occasions for shared art and communal celebration, and their customs often incorporate natural cycles and the environments in which they live.",
                  "Their relationships with other peoples vary according to local circumstances. The combination of goat-like anatomy, fey heritage, unusual magical resilience, and traditions of music and celebration are common to many depictions of satyrs, while local customs and social arrangements differ.",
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
