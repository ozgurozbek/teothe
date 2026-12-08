"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function KoboldContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Kobold"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/kobold.png"}
              alt={"A small reptilian humanoid with draconic features."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Kobold",
                text: [
                  "Kobolds are small reptilian humanoids with scales, tails, snouts, and other features associated with dragons. Their size is modest compared with many humanoids, but their bodies are adapted to movement through narrow passages and cramped spaces. Their appearance varies, although draconic features are a common element of their physical identity.",
                  "Kobolds have a long association with dragons. Some communities serve or revere powerful dragons, while others understand their draconic ancestry in different ways. This relationship can involve loyalty, fear, ancestry, magical affinity, or independence, and it is not identical among all kobold groups.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Warrens and Craft",
                level: 2,
                text: [
                  "Kobolds are especially associated with tunnels, warrens, mines, and underground settlements. Their homes may contain narrow passages, low ceilings, concealed routes, and carefully prepared traps. These features take advantage of their small size and knowledge of the terrain, allowing them to defend a settlement against much larger intruders.",
                  "Mining, excavation, trapping, and the construction of simple mechanisms are recurring parts of kobold life. They often make practical use of limited materials and adapt existing spaces rather than building large open structures. Their devices can be ingenious, with hazards and defences arranged to channel movement through a warren and protect its inhabitants.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Society and Draconic Heritage",
                level: 2,
                text: [
                  "Kobold communities depend on cooperation and the shared maintenance of their settlements. Common social roles include mining, construction, watchkeeping, trapping, and work with magic. Leadership may be held by chieftains, elders, or individuals with particular authority or magical ability, while local structures differ between warrens.",
                  "Draconic ancestry has a prominent place in kobold tradition, but does not define every relationship or belief. Some groups are closely attached to a dragon, while others preserve their own customs and independence. Their small stature, underground adaptation, trapcraft, and varied connection to dragons are recurring features of kobold lore.",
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
