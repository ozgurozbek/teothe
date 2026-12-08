"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function PlasmoidContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Plasmoid"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/plasmoid.png"}
              alt={"A translucent amorphous humanoid form made of living ooze."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Plasmoid",
                text: [
                  "Plasmoids are sentient, amorphous beings whose bodies are formed from an elastic, ooze-like substance. They lack a rigid skeleton and can redistribute their body mass to alter their shape. A plasmoid may form a roughly humanoid outline or take a less defined shape.",
                  "Plasmoids are intelligent and capable of communication, memory, and complex relationships. Their unusual bodies do not make them mindless creatures. They can understand tools and equipment, interact with other peoples, and form limbs or pseudopods when they need to manipulate objects.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Body and Senses",
                level: 2,
                text: [
                  "A plasmoid's body is flexible and cohesive. It can stretch, compress, flatten, and pass through openings too narrow for an ordinary humanoid, provided the opening is large enough for its mass. It can extrude pseudopods or form hand-like appendages to grasp and carry objects.",
                  "Their appearance varies widely. A plasmoid may create a head, face, or other recognisable features, but these are expressions of a changeable body rather than permanent anatomy. Colour, translucency, surface texture, and overall shape differ, and the body can be reshaped without losing the individual's identity.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Origins and Community",
                level: 2,
                text: [
                  "Plasmoids can live independently or as members of communities. Their social customs and relationships vary, and their amorphous physiology does not dictate one occupation or form of society. Their ability to alter their shape affects how they use clothing, tools, containers, and constructed spaces.",
                  "Their identity is defined by sentience and an ooze-like body capable of substantial change while retaining a continuous individual. Their anatomy distinguishes them from other humanoids, but they share the capacities for memory, communication, learning, and social connection found among other intelligent peoples.",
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
