"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function TritonContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Triton"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/triton.png"}
              alt={"An aquatic humanoid with webbed hands, fin-like features, and scaled skin."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Triton",
                text: [
                  "Tritons are aquatic humanoids adapted to life beneath the sea. They have humanoid bodies with webbed hands and feet, gills, and other features suited to swimming and underwater movement. Their colouring often includes shades of blue, green, or other aquatic tones, and some have fin-like crests or markings.",
                  "Tritons can live underwater and on land. Their ability to move between the two environments distinguishes them from peoples whose bodies are exclusively aquatic, while their gills and webbing remain important parts of their physical identity. Their homes and equipment are often adapted to life in the sea.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Physiology and Adaptation",
                level: 2,
                text: [
                  "Their bodies are suited to swimming, with webbed extremities that provide propulsion and control. Gills allow them to breathe underwater, while their humanoid anatomy supports movement and activity on land. Their physical features may include scales, fins, crests, or webbing, with variation between individuals.",
                  "Tritons are not the same as merfolk or sea elves. Their basic body plan remains humanoid rather than fish-tailed or elven, even though all three peoples are associated with aquatic environments. Triton anatomy supports both underwater life and contact with surface communities.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "History and Society",
                level: 2,
                text: [
                  "Triton societies have often been associated with the protection of underwater regions. Their traditions may emphasise duty, discipline, and the defence of ocean communities against dangerous creatures from deep waters. Many accounts describe organised responsibilities and a strong concern for the safety of aquatic settlements.",
                  "Tritons maintain knowledge of underwater environments, aquatic creatures, and routes through the sea. Their relationships with surface societies range from limited contact to trade and cooperation. The organisation of their communities and the particular responsibilities they maintain vary, while their aquatic adaptation and history of guarding the sea are recurring features.",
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
