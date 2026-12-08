"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function KalashtarContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Kalashtar"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/kalashtar.png"}
              alt={"A humanoid with calm features and a subtle, contemplative expression."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Kalashtar",
                text: [
                  "Kalashtar are a people whose lineage began through a bond between human ancestors and benevolent spirits associated with dreams. The spiritual beings became part of a shared hereditary connection rather than possessing individual bodies in the ordinary sense. Their descendants carry both human ancestry and an inherited spiritual presence, creating a distinct lineage.",
                  "Kalashtar appear largely human, although their identity is marked by mental abilities and a distinctive relationship with dreams. Their heritage is shared across family lines, and its influence is not limited to one individual spirit guiding one individual person. The bond is a collective spiritual inheritance passed from generation to generation.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Shared Mind and Spiritual Heritage",
                level: 2,
                text: [
                  "Kalashtar possess strong mental discipline and can communicate telepathically. Their inherited connection supports resistance to mental intrusion and an unusual awareness of thought. These abilities are associated with the spiritual lineage that forms part of their identity, rather than with ordinary biological variation alone.",
                  "Dreams and mental focus have an important place in kalashtar traditions. Their spiritual ancestors are associated with the realm of dreams, but kalashtar are not simply vessels or temporary hosts. The bond is woven into the lineage itself, and its influence continues through descendants who share the same inherited spiritual history.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Culture and History",
                level: 2,
                text: [
                  "Kalashtar communities preserve their shared heritage through family history, meditation, and the transmission of tradition. Their spiritual connection can create a sense of kinship that extends beyond immediate relatives, linking people through the ancestral presence they share. Mental discipline and the study of thought are recurring cultural practices.",
                  "Kalashtar often live among other humanoid populations and can resemble humans closely. Their customs and social structures are shaped by local circumstances, while their shared spiritual lineage and mental abilities provide a common identity. Their history is defined by the joining of human ancestry with benevolent dream spirits and the traditions that grew from that union.",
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
