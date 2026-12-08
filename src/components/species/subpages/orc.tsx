"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function OrcContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Orc"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/orc.png"}
              alt={"A muscular humanoid with prominent lower tusks and a strong build."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Orc",
                text: [
                  "Orcs are muscular humanoids with prominent lower tusks, heavy brows, and powerful builds. Their skin commonly appears in shades of grey, green, or earth tones, and their physical strength and endurance are well known. Their features vary between communities, but the tusks and sturdy frame are recurring characteristics.",
                  "Orc history is long and varied. Different communities preserve different accounts of their origins, and relationships with neighbouring peoples have often been shaped by conflict, displacement, and competition over territory. These experiences are not universal to every orc group, and orc societies have developed in many different circumstances.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Origins and History",
                level: 2,
                text: [
                  "Orc communities include clans, tribes, travelling groups, and settled populations. Kinship, shared resources, and mutual obligations can be important to their organisation. Some communities maintain strong martial traditions, while others are organised around trade, craft, agriculture, or other forms of work.",
                  "Their physical resilience and endurance are recurring aspects of orc identity, but do not determine a single occupation or social role. Orcs form families, communities, and cultures with varied institutions and traditions. Their material culture can include weapons, tools, craftwork, clothing, and equipment suited to the environments in which they live.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Society and Culture",
                level: 2,
                text: [
                  "Orc societies are shaped by local history and by their relations with neighbouring peoples. Their communities may be organised around clan leadership, elected or inherited authority, or other forms of social structure. Warfare and migration appear in many histories, but trade, cooperation, and coexistence are also part of orc experience.",
                  "Their tusks, stature, and physical strength are biological features; beliefs, customs, and political arrangements are cultural and vary from group to group. Orcs are not defined by a single universal government or moral outlook, and their histories include a broad range of social arrangements and relationships.",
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
