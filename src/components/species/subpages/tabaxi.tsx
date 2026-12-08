"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function TabaxiContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Tabaxi"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/tabaxi.png"}
              alt={"A feline humanoid with fur, whiskers, and a long tail."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Tabaxi",
                text: [
                  "Tabaxi are feline humanoids with furred bodies, tails, whiskers, and faces resembling those of cats. Their appearance varies considerably, with different coat patterns, colours, body types, and feline features. Their hands and feet retain humanoid structure while bearing claws, and their movement combines balance and agility with dexterous manipulation.",
                  "Tabaxi are known for keen senses and physical abilities associated with feline ancestry. Their bodies support climbing, quick movement, and sudden bursts of speed. Their eyes are adapted to dim conditions, and their claws can be used for gripping and climbing as well as defence.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Abilities",
                level: 2,
                text: [
                  "Tabaxi coats can be spotted, striped, mottled, or plain, and their features may resemble a wide range of cats. Their tails and flexible bodies support balance, while their claws and limbs are suited to climbing. These features vary between individuals and communities, so tabaxi do not share one uniform appearance.",
                  "Their senses and movement are among their most notable physical characteristics. Tabaxi can climb effectively, move quickly, and respond with feline agility. Their appearance and physical capabilities reflect their animal ancestry, while their humanoid hands and posture allow them to use tools and equipment in ways comparable to other peoples.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Culture and History",
                level: 2,
                text: [
                  "Tabaxi communities include travelling groups and settled populations. Some preserve oral histories and collect knowledge from distant places, while others maintain local traditions shaped by their homes and relationships with neighbouring peoples. Travel and storytelling are recurring themes in many tabaxi cultural descriptions.",
                  "The preservation of knowledge can take the form of stories, accounts of distant places, and objects gathered through travel or exchange. These traditions vary between communities, and tabaxi do not all share one occupation or manner of life. Their feline appearance, agility, keen senses, and varied cultural histories distinguish them as a people.",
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
