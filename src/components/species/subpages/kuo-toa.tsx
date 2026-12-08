"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function KuotoaContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Kuo-toa"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/kuo-toa.png"}
              alt={"A fish-like humanoid with bulging eyes and damp, scaled skin."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Kuo-toa",
                text: [
                  "Kuo-toa are fish-like humanoids commonly found in dark underground waters. Their bodies are covered in slick scales, their hands and feet are webbed, and their large eyes are suited to dim or submerged environments. Their skin can be pale, greenish, or mottled, and their anatomy supports movement through water and damp subterranean places.",
                  "Kuo-toa are distinguished by the unusual power of collective belief. Their communities can become so convinced of the existence or power of an imagined being that their shared belief gives it a supernatural reality. This ability makes their religious traditions unlike those of most other peoples.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Physiology and Environment",
                level: 2,
                text: [
                  "Their amphibious bodies are adapted to flooded caverns, subterranean lakes, and underground waterways. Webbed hands and feet support swimming, while their large eyes and moisture-dependent skin suit humid environments. Their settlements are usually associated with reliable access to water and the food and shelter it provides.",
                  "Kuo-toa communities use tools and weapons, build structures suited to aquatic surroundings, and maintain communal spaces for worship. Their societies are commonly organised around priests and religious authorities, whose influence can be considerable because collective belief has tangible consequences. Their beliefs can change rapidly, and the objects of worship may be real or imagined.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Belief and Society",
                level: 2,
                text: [
                  "The relationship between belief and reality is central to kuo-toa society. Shared conviction can create or empower a being, and religious practices can have effects beyond the intentions of individual worshippers. This makes communal belief a source of both social authority and unpredictable supernatural events.",
                  "Kuo-toa communities are not always unified. Their beliefs, leaders, and local circumstances can shift, producing competing traditions and changes in worship. Their fish-like anatomy, subterranean aquatic habitats, and the power of collective belief are the defining features of their people.",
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
