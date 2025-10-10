import {Head, Slot} from "zudoku/components";
import {Button} from "zudoku/ui/Button";
import {HoverCard} from "zudoku/ui/HoverCard";

export const HomePage = () => {
    return (
        <section className="">
            <Slot.Source name="head-navigation-start" type="append">
                <Button>Login</Button>
            </Slot.Source>
            <Slot.Source name="top-navigation-side" type="append">
                <Button>Login 2</Button>
            </Slot.Source>
            <Slot.Source name="top-navigation-side" type="append">
                <HoverCard>Login 2</HoverCard>
            </Slot.Source>

            {/*<Slot.Source name="top-navigation-before" type="append">*/}
            {/*    <Button>top-navigation-before</Button>*/}
            {/*</Slot.Source>*/}

            {/*<Slot.Target name="page-header"/>*/}

            {/*<Slot.Source name="api-keys-list-page" type="append">*/}
            {/*    <Button>api-keys-list-page</Button>*/}
            {/*</Slot.Source>*/}

            {/*<Slot.Source name="api-keys-list-page-before-keys" type="append">*/}
            {/*    <Button>api-keys-list-page-before-keys</Button>*/}
            {/*</Slot.Source>*/}

            {/*<Slot.Source name="footer-after" type="append">*/}
            {/*    <Button>footer-after</Button>*/}
            {/*</Slot.Source>*/}

            {/*<Slot.Source name="footer-before" type="append">*/}
            {/*    <Button>footer-before</Button>*/}
            {/*</Slot.Source>*/}

            {/*<Slot.Source name="head-navigation-end" type="append">*/}
            {/*    <Button>head-navigation-end</Button>*/}
            {/*</Slot.Source>*/}

            {/*<Slot.Source name="layout-after-head" type="append">*/}
            {/*    <Button>layout-after-head</Button>*/}
            {/*</Slot.Source>*/}

            {/*<Slot.Source name="layout-before-head" type="append">*/}
            {/*    <Button>layout-before-head</Button>*/}
            {/*</Slot.Source>*/}

            {/*<Slot.Source name="top-navigation-after" type="append">*/}
            {/*    <Button>top-navigation-after</Button>*/}
            {/*</Slot.Source>*/}

            {/*<Slot.Source name="content-before" type="append">*/}
            {/*    <Button>content-before</Button>*/}
            {/*</Slot.Source>*/}

            {/*<Slot.Source name="content-after" type="append">*/}
            {/*    <Button>content-after</Button>*/}
            {/*</Slot.Source>*/}

            {/*<Slot.Source name="navigation-after" type="append">*/}
            {/*    <Button>navigation-after</Button>*/}
            {/*</Slot.Source>*/}

            {/*<Slot.Source name="navigation-before" type="append">*/}
            {/*    <Button>navigation-before</Button>*/}
            {/*</Slot.Source>*/}

            <Head>
                <title>Home Page</title>
            </Head>

            <h3>Private Dashboard</h3>
            <p>Access to private APIs and features.</p>
            {/*<Button>Logout</Button>*/}
        </section>
    );
};
