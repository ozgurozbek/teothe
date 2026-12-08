"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function MerfolkContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Merfolk"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/merfolk.png"}
              alt={"An aquatic humanoid with a humanoid upper body and fish tail."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Merfolk",
                text: [
                  "Merfolk are aquatic humanoids with a human-like upper body and a fish-like lower body. Their tails provide propulsion and steering in water, while their upper bodies, arms, and hands allow them to use tools and manipulate objects. Their appearance varies, with different skin, hair, scale, fin, and tail colours.",
                  "Merfolk are adapted to aquatic life and inhabit seas, coastal waters, reefs, and other underwater environments. Their fish-like lower bodies distinguish them from aquatic humanoids with legs and from elven peoples whose anatomy remains primarily humanoid.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Physiology and Habitat",
                level: 2,
                text: [
                  "The fish tail is the most distinctive feature of merfolk anatomy. Its shape and fins support swimming, while the humanoid upper body allows the use of crafted tools and equipment. Other aquatic characteristics can include scales, webbing, or fin-like features, although the details vary across depictions and communities.",
                  "Merfolk settlements make use of underwater materials and terrain. Coral, stone, shells, kelp, and other marine resources can be used in construction and craft. Their movement and daily life are shaped by currents, tides, depth, and access to food and shelter beneath the surface.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Society and Traditions",
                level: 2,
                text: [
                  "Merfolk form a range of aquatic communities, from small settlements to more extensive societies. Their forms of leadership, trade, and contact with surface peoples differ according to local history and environment. Some communities maintain contact with land-dwellers, while others are more closely focused on the sea.",
                  "Their shared aquatic anatomy is the clearest common feature of the people. Local histories and cultural traditions vary, and merfolk are not defined by one universal government, religion, or relationship with surface societies. Their homes, craft, and customs reflect the waters in which they live.",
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
