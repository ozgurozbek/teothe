"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function ThrikreenContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Thri-kreen"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/thri-kreen.png"}
              alt={"An insectoid humanoid with a mantis-like head and four arms."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Thri-kreen",
                text: [
                  "Thri-kreen are insectoid humanoids with hard exoskeletons, elongated limbs, and heads resembling those of praying mantises. They commonly have four arms, powerful hind legs, and mandibles. Their chitinous bodies provide natural protection, while their distinctive anatomy allows them to handle several objects at once.",
                  "Their appearance and movement differ sharply from those of mammals and ordinary humanoids. Antennae, compound eyes, jointed limbs, and mouthparts are recurring insect-like features. Their bodies are adapted to movement across difficult terrain and can support rapid running and powerful leaps.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Physiology and Communication",
                level: 2,
                text: [
                  "Thri-kreen have an exoskeleton rather than an internal skeleton of bones. Their four arms provide unusual manual dexterity, while their powerful legs support swift movement. Their mandibles and other mouthparts are adapted to feeding and differ from humanoid jaws, and their antennae and compound eyes contribute to how they sense their surroundings.",
                  "Their communication differs from ordinary humanoid speech. Thri-kreen can communicate through clicks and other sounds, gestures, and telepathic contact. This allows them to exchange information despite the differences in their vocal anatomy and supports communication with other intelligent creatures.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Society and Environment",
                level: 2,
                text: [
                  "Thri-kreen communities are shaped by the demands of their environments and the availability of food, water, and shelter. Some groups travel in search of resources, while others establish more lasting homes. Their insectoid anatomy and means of communication influence how they coordinate work and movement.",
                  "Their four arms, exoskeleton, and unusual communication are shared features of the people. Social structures, relationships with other peoples, and settlement patterns vary between groups. Their identity is defined by insectoid physiology and their distinctive ways of moving, sensing, and communicating rather than by one universal political order.",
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
