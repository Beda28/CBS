import styled from "styled-components";
import { Building2, LayoutDashboard, Network, Users } from "lucide-react";

type SidebarProps = {
    activeIndex?: 1 | 2 | 3 | 4;
    activeText?: string;
};

export const Sidebar = ({ activeIndex = 1, activeText = "" }: SidebarProps) => {
    return <>
        <Head>
            <SideHead>
                <Logo href="/">EMS</Logo>
                <SubLogo>Employee Magement Service</SubLogo>

                <LinkHeader>WORKSPACE</LinkHeader>

                <LinkButtonBox>
                    <LinkButton href="/"    $active={activeIndex === 1}><LayoutDashboard />대시보드</LinkButton>
                    <LinkButton href="/emp" $active={activeIndex === 2}><Users />직원관리</LinkButton>
                    <LinkButton href="/dep" $active={activeIndex === 3}><Building2 />부서관리</LinkButton>
                    <LinkButton href="/pos" $active={activeIndex === 4}><Network />직급관리</LinkButton>
                </LinkButtonBox>
            </SideHead>

            <TopHead>
                <TopText>{activeText}</TopText>
            </TopHead>
        </Head>
    </>
}

const Head = styled.div`
    display: flex;
    background: none;
`

const TopHead = styled.div`
    display: flex;
    align-items: center;

    padding: 20px 20px;
    width: 100%;
    height: 75px;

    background-color: #FFFFFF;
`

const TopText = styled.p`
    color: #9699A2;
    background: none;
    font-size: 20px;
    font-weight: 500;
`

const SideHead = styled.header`
    display: flex;
    flex-direction: column;
    align-items: center;

    width: 300px;
    height: 100vh;
    padding: 30px 0;

    background-color: #24262B;
`

const Logo = styled.a`
    font-size: 36px;
    font-weight: 800;
    color: #e04f4f;
    text-decoration: none;
    background: none;

    width: 100%;
    padding: 0 30px;
`

const SubLogo = styled.p`
    font-size: 16px;
    font-weight: 600;
    color: #B4B7C0;

    width: 100%;
    padding: 0 30px;
    background: none;
`

const LinkHeader = styled.p`
    font-size: 14px;
    font-weight: 600;

    margin: 60px 0 10px;

    width: 90%;
    color: #B4B7C0;
    background: none;
`

const LinkButtonBox = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    width: 100%;
    background: none;
`

const LinkButton = styled.a<{ $active?: boolean}>`
    font-size: 24px;
    font-weight: 500;
    text-decoration: none;

    background-color: ${(props) => props.$active ? "#423034" : "#23252B"};
    color:            ${(props) => props.$active ? "#E04F4F" : "#B4B7C0"};

    width: 90%;
    height: 50px;
    padding: 0 20px;
    margin: 5px 0;

    display: flex;
    align-items: center;
    border-radius: 5px;

    transition: 0.2s;
    gap: 10px;

    &:hover{
        cursor: pointer;
        background-color: ${(props) => props.$active ? "#423034" : "#32353d"};
    }

    & > * {
        background: none;
    }
`
