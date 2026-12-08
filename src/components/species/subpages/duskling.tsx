"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function DusklingContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Duskling"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/duskling.png"}
              alt={"A mysterious humanoid with a subtle, otherworldly appearance."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Duskling",
                text: [
                  "Dusklings are an uncommon people whose nature is marked by innate magic. They are described as travellers between distant places, and their supernatural abilities are connected to fey magic. Rather than depending entirely on formal spellcasting, a duskling's magical qualities are inherent and can be expressed through several different effects.",
                  "Their identity is associated with movement between worlds and with a form of magic that suffuses the body. The precise appearance and customs of dusklings are not extensively established in the available lore, so their defining features are their innate magical nature, their connection to fey power, and their tradition of travel.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Innate Magic",
                level: 2,
                text: [
                  "Duskling magic is innate rather than simply learned from a spellbook or acquired through membership in a magical order. It can manifest as different supernatural effects, and those manifestations are expressions of the duskling's own nature. Their magical heritage is therefore a physical and spiritual part of their identity.",
                  "Their supernatural abilities arise from their own nature rather than solely from formal spellcasting. These abilities are part of their inherited magical identity.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Origins and Heritage",
                level: 2,
                text: [
                  "Dusklings are associated with travel between distant realms and with the use of innate fey magic. Their communities do not share a single established homeland or political structure; the common features are their innate fey magic and association with journeys between worlds.",
                  "Their communities and customs are therefore not described in a single comprehensive tradition. The consistent elements are their magical nature, their unusual origins, and their association with journeys between worlds; more specific social details are not established as universal duskling lore.",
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
