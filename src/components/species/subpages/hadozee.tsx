"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function HadozeeContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Hadozee"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/hadozee.png"}
              alt={"A simian humanoid with gliding membranes between its limbs."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Hadozee",
                text: [
                  "Hadozee are agile, simian humanoids with long limbs, grasping hands and feet, and a membrane of skin between the limbs that allows them to glide. Their bodies are suited to climbing and moving through trees or other elevated structures. Their appearance is varied, with fur and facial features that resemble different kinds of primates.",
                  "The gliding membrane is one of their most distinctive physical features. When spread, it allows a hadozee to catch air and descend in a controlled glide. Their powerful hands and feet help them grip branches, rigging, and other surfaces, making them naturally suited to climbing and movement above the ground.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Movement",
                level: 2,
                text: [
                  "Hadozee are adapted to arboreal movement. Their long arms and legs allow them to climb, while grasping feet and hands support movement along branches and ropes. Their gliding membranes connect the limbs and can be spread to slow a fall or travel between elevated points. These adaptations work together to make them highly mobile in three-dimensional environments.",
                  "Their physical structure also affects clothing and equipment. Garments must accommodate the membrane and leave the limbs free to climb and glide. Hadozee can use ordinary tools and weapons, but their dexterity and ability to move through rigging and elevated spaces have made them familiar in settings where climbing and shipboard work are common.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "History and Community",
                level: 2,
                text: [
                  "Hadozee are often encountered as travellers and crew members aboard vessels, where their climbing ability and gliding movement are useful. Their communities and social structures are not defined by one universal form of government or one occupation, but their physical adaptations have given them a recurring association with travel and work in elevated environments.",
                  "Their history includes a long relationship with forested habitats and the development of gliding as a natural means of movement. Their simian appearance, grasping extremities, and gliding membranes distinguish them from other humanoids. The details of local hadozee culture vary, while their arboreal anatomy remains the common feature shared by the people.",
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
