import { Calendar, Home, Inbox, Search, Settings, ChevronUp, User2, Gamepad2, Puzzle, GraduationCap, Eye, Newspaper, Users, Trophy, BarChart3, History, MoreHorizontal } from "lucide-react"

import {

  Sidebar,

  SidebarContent,

  SidebarGroup,

  SidebarGroupContent,

  SidebarGroupLabel,

  SidebarMenu,

  SidebarMenuButton,

  SidebarMenuItem,

  SidebarMenuSub,

  SidebarMenuSubButton,

  SidebarMenuSubItem,

} from "@/components/ui/sidebar"

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export function AppSidebar() {

  return (

    <Sidebar>

      <SidebarContent>

        <SidebarGroup>

          <SidebarGroupLabel>Chess Arena</SidebarGroupLabel>

          <SidebarGroupContent>

            <SidebarMenu>

              <SidebarMenuItem>

                <SidebarMenuButton asChild>

                  <a href="/play">

                    <Gamepad2 />

                    <span>Play</span>

                  </a>

                </SidebarMenuButton>

              </SidebarMenuItem>

              <SidebarMenuItem>

                <SidebarMenuButton asChild>

                  <a href="/puzzles">

                    <Puzzle />

                    <span>Puzzles</span>

                  </a>

                </SidebarMenuButton>

              </SidebarMenuItem>

              <SidebarMenuItem>

                <SidebarMenuButton asChild>

                  <a href="/learn">

                    <GraduationCap />

                    <span>Learn</span>

                  </a>

                </SidebarMenuButton>

              </SidebarMenuItem>

              <SidebarMenuItem>

                <SidebarMenuButton asChild>

                  <a href="/watch">

                    <Eye />

                    <span>Watch</span>

                  </a>

                </SidebarMenuButton>

              </SidebarMenuItem>

              <SidebarMenuItem>

                <SidebarMenuButton asChild>

                  <a href="/news">

                    <Newspaper />

                    <span>News</span>

                  </a>

                </SidebarMenuButton>

              </SidebarMenuItem>

              <Collapsible>

                <CollapsibleTrigger asChild>

                  <SidebarMenuButton>

                    <Users />

                    <span>Social</span>

                    <ChevronUp className="ml-auto" />

                  </SidebarMenuButton>

                </CollapsibleTrigger>

                <CollapsibleContent>

                  <SidebarMenuSub>

                    <SidebarMenuSubItem>

                      <SidebarMenuSubButton asChild>

                        <a href="/social/friends">

                          <span>Friends</span>

                        </a>

                      </SidebarMenuSubButton>

                    </SidebarMenuSubItem>

                    <SidebarMenuSubItem>

                      <SidebarMenuSubButton asChild>

                        <a href="/social/clubs">

                          <span>Clubs</span>

                        </a>

                      </SidebarMenuSubButton>

                    </SidebarMenuSubItem>

                    <SidebarMenuSubItem>

                      <SidebarMenuSubButton asChild>

                        <a href="/social/chat">

                          <span>Chat</span>

                        </a>

                      </SidebarMenuSubButton>

                    </SidebarMenuSubItem>

                  </SidebarMenuSub>

                </CollapsibleContent>

              </Collapsible>

              <SidebarMenuItem>

                <SidebarMenuButton asChild>

                  <a href="/tournaments">

                    <Trophy />

                    <span>Tournaments</span>

                  </a>

                </SidebarMenuButton>

              </SidebarMenuItem>

              <SidebarMenuItem>

                <SidebarMenuButton asChild>

                  <a href="/leaderboard">

                    <BarChart3 />

                    <span>Leaderboard</span>

                  </a>

                </SidebarMenuButton>

              </SidebarMenuItem>

              <SidebarMenuItem>

                <SidebarMenuButton asChild>

                  <a href="/history">

                    <History />

                    <span>History</span>

                  </a>

                </SidebarMenuButton>

              </SidebarMenuItem>

              <Collapsible>

                <CollapsibleTrigger asChild>

                  <SidebarMenuButton>

                    <MoreHorizontal />

                    <span>More</span>

                    <ChevronUp className="ml-auto" />

                  </SidebarMenuButton>

                </CollapsibleTrigger>

                <CollapsibleContent>

                  <SidebarMenuSub>

                    <SidebarMenuSubItem>

                      <SidebarMenuSubButton asChild>

                        <a href="/more/shop">

                          <span>Shop</span>

                        </a>

                      </SidebarMenuSubButton>

                    </SidebarMenuSubItem>

                    <SidebarMenuSubItem>

                      <SidebarMenuSubButton asChild>

                        <a href="/more/videos">

                          <span>Videos</span>

                        </a>

                      </SidebarMenuSubButton>

                    </SidebarMenuSubItem>

                    <SidebarMenuSubItem>

                      <SidebarMenuSubButton asChild>

                        <a href="/more/tools">

                          <span>Tools</span>

                        </a>

                      </SidebarMenuSubButton>

                    </SidebarMenuSubItem>

                  </SidebarMenuSub>

                </CollapsibleContent>

              </Collapsible>

            </SidebarMenu>

          </SidebarGroupContent>

        </SidebarGroup>

      </SidebarContent>

    </Sidebar>

  )

}