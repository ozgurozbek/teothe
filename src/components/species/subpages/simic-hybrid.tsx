"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function SimicHybridContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Simic Hybrid"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/simic-hybrid.png"}
              alt={"A humanoid with biological adaptations such as fins, claws, or carapace."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Simic Hybrid",
                text: [
                  "Simic hybrids are humanoids whose bodies have been altered through magical and biological experimentation. Their anatomy retains a humanoid structure but incorporates features drawn from aquatic, reptilian, or other animal forms. These changes can include gills, fins, carapaces, claws, enhanced limbs, or other specialised structures.",
                  "Unlike a naturally inherited species with a single ancestry, simic hybrids result from deliberate modification. Their physical variety is therefore unusually broad, and two hybrids may have very different adaptations. The process changes the body itself, not merely its outward appearance.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Altered Physiology",
                level: 2,
                text: [
                  "The adaptations found in simic hybrids are biological as well as magical. Some support movement and breathing underwater, while others provide protection, climbing ability, or natural weapons. Their modified anatomy may incorporate traits that would not ordinarily occur together in an unaltered humanoid body.",
                  "The exact combination of adaptations depends on the alteration that produced the hybrid. Gills and fins change movement and respiration; carapaces and other protective structures affect how the body withstands harm; additional appendages can provide new ways to move or manipulate objects. Their core humanoid body plan remains recognisable beneath these changes.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Origin and Identity",
                level: 2,
                text: [
                  "Simic hybrids originate through a process of deliberate biological alteration using magical and scientific methods. The aims and methods of the process can differ, producing a range of physical adaptations. Their origin is therefore connected to experimentation and modification rather than to a natural ancestral population.",
                  "A hybrid retains its memories, identity, relationships, and cultural background from before the alteration. The changes to the body affect how it interacts with the environment, but they do not erase its previous history. Their shared feature is the fact of modification, not a universal profession, belief, or social organisation.",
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
