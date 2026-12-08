"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function OwlinContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Owlin"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/owlin.png"}
              alt={"An owl-like humanoid with feathered wings and large eyes."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Owlin",
                text: [
                  "Owlin are owl-like humanoids with feathered bodies, broad wings, and large eyes. Their appearance combines a humanoid posture and hands with the head, plumage, and flight anatomy of owls. Feather patterns and colours vary, and individual faces may resemble different kinds of owl.",
                  "Their wings allow true flight, and their feather structure supports quiet movement through the air. Owlin can move with little sound, while their hearing and vision are adapted to detecting activity in dim conditions. Their owl-like anatomy is the defining feature of the people.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Flight",
                level: 2,
                text: [
                  "Owlin have feathered wings attached to the back, strong legs, and feet with talons. Their heads are owl-like, with forward-facing eyes and facial feathering that can form a disc around the face. Their plumage ranges from pale and mottled to dark and patterned, reflecting the variety found among owls.",
                  "Their flight is notably quiet, a feature of the feather structure and wing movement. Their large eyes are suited to low-light conditions, and their hearing supports awareness of movement nearby. Their physical capabilities are tied to owl-like anatomy rather than to a single occupation or cultural role.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Origins and Communities",
                level: 2,
                text: [
                  "Owlin communities can be found in a range of environments, and their customs are not defined by one universal homeland or political system. Flight and keen senses influence the practical details of daily life, including clothing, equipment, architecture, and travel.",
                  "Their wings require room to open and move, while their quiet flight and low-light vision are useful in many kinds of environment. Their shared lore centres on owl-like anatomy, flight, and keen senses; other aspects of owlin community life vary with their surroundings and local traditions.",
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
