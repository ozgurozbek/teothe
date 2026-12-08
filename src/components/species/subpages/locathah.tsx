"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function LocathahContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Locathah"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/locathah.png"}
              alt={"A fish-like humanoid with scales, fins, and a fish-shaped head."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Locathah",
                text: [
                  "Locathah are aquatic fish-folk with humanoid bodies, scales, fins, and distinctive fish-like heads. Their bodies are adapted to life underwater, where their gills allow them to breathe and their fins support swimming. Their appearance varies, but their aquatic physiology is a defining feature of the species.",
                  "Locathah can survive outside water for a limited period, but they remain dependent on access to a suitable aquatic environment. Their physical needs influence travel, settlement, and contact with land-dwelling peoples. Water is not merely a preferred habitat; it is essential to their ordinary life and well-being.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Physiology and Aquatic Life",
                level: 2,
                text: [
                  "Locathah communities are associated with coastal and marine environments where food, shelter, and safe underwater habitats are available. Their settlements make use of materials and resources found beneath the surface, and their daily routines are shaped by tides, currents, and access to water.",
                  "Their aquatic nature distinguishes them from fish-tailed merfolk and from amphibious peoples who can spend longer periods on land. Locathah must account for their limited time out of water when travelling or dealing with surface communities, and their equipment and customs reflect that practical necessity.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "History and Society",
                level: 2,
                text: [
                  "Locathah history includes periods of enslavement, conflict, and pressure from stronger aquatic peoples. Despite these threats, locathah communities have maintained their own settlements and forms of leadership. Their shared history of hardship has influenced the importance of cooperation and the protection of their homes.",
                  "Locathah societies maintain traditions, local authorities, and systems of mutual support. Their relationships with other aquatic peoples vary, ranging from trade and alliance to hostility. Their fish-like anatomy, dependence on water, and history of survival under external threats are recurring elements of locathah identity.",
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
