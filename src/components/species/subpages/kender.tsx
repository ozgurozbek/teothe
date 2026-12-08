"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function KenderContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Kender"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/kender.png"}
              alt={"A small humanoid with pointed ears and practical travelling clothes."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Kender",
                text: [
                  "Kender are small humanoids with pointed ears and a stature broadly comparable to halflings. Their features are often described as youthful, and their traditional clothing is practical for travel. Kender commonly carry pouches and containers filled with small objects, keepsakes, tools, and items gathered through their travels.",
                  "A distinctive part of kender culture is the hoopak, a traditional implement that can serve several practical purposes, including as a walking aid, staff, or sling. Their equipment and material culture are closely associated with movement, exploration, and the handling of unfamiliar objects.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Customs",
                level: 2,
                text: [
                  "Kender traditions place importance on travel, discovery, and the exchange of stories. Accounts of journeys and unusual encounters are commonly shared within communities, and objects gathered along the way can serve as reminders of people and places. These customs help preserve shared experience and knowledge across families and settlements.",
                  "Kender traditions frequently centre on the exploration of unfamiliar places and objects. Their culture is also distinguished by travel, storytelling, the hoopak, and the keeping of objects that carry personal or historical significance.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Community and Storytelling",
                level: 2,
                text: [
                  "Kender communities maintain traditions of storytelling and the preservation of memories. Tales can record journeys, encounters, unusual discoveries, and the exchange of favours or information. Stories may be embellished in their telling, but the practice of sharing them is an important means of maintaining community identity.",
                  "Kender families and communities often develop wide networks through travel and contact with other settlements. Their traditional belongings may include objects whose meaning lies in the story attached to them, rather than in their monetary value. Their social customs and local histories vary, while the hoopak, storytelling, and travel remain recurring elements of kender culture.",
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
