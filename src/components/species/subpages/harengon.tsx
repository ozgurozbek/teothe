"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function HarengonContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Harengon"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/harengon.png"}
              alt={"A hare-like humanoid with long ears and powerful hind legs."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Harengon",
                text: [
                  "Harengons are rabbit-like humanoids with long ears, furred bodies, and powerful hind legs. Their appearance ranges from hare-like to more rabbit-like, with variation in coat colour, facial shape, and build. Their ears are highly mobile and their hearing is keen, while their legs support sudden bursts of speed and powerful leaps.",
                  "Harengon heritage is associated with fey magic. Their quick reactions and rapid movement are recurring features of their physical nature, reflected in their ability to respond rapidly to sudden changes in their surroundings. Their fey connection is an element of their ancestry rather than proof that every harengon shares one home or culture.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Natural Abilities",
                level: 2,
                text: [
                  "Their physical form is adapted to rapid movement. Long hind legs provide strong acceleration and jumping power, while their feet and balance allow them to change direction quickly. Their long ears can detect distant sounds and subtle movement, and their bodies respond quickly to changes in their surroundings.",
                  "Harengon are known for quick reflexes and nimble movement. Their rapid reactions and powerful leaps are characteristic physical capabilities. Their bodies and magical heritage distinguish them from other small humanoids, although individual appearance and physical proportions vary.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Origins and Communities",
                level: 2,
                text: [
                  "Harengon communities are not described by one universal government or social order. Their fey ancestry and rabbit-like nature are the clearest shared elements, while their homes and customs can differ according to where groups live. Some accounts associate them with travel and the communities encountered along the way.",
                  "Their long ears, powerful legs, and quick movement influence the practical details of daily life. Clothing and equipment need to accommodate their ears and allow free movement of the legs. Their identity is rooted in their fey heritage and distinctive animal traits, rather than in a prescribed occupation or uniform temperament.",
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
