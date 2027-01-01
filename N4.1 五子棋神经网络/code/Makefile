CXX = g++
CXXFLAGS = -std=c++11 -O2 -Wall -Wextra

all: game gen_data train test play net_pick human_vs_net human_vs_net_all human_vs_net_smart threat_diag

game: game.cpp gomoku.cpp gomoku.h
	$(CXX) $(CXXFLAGS) -o game game.cpp gomoku.cpp

gen_data: gen_data.cpp gomoku.cpp features.cpp gomoku.h features.h
	$(CXX) $(CXXFLAGS) -o gen_data gen_data.cpp gomoku.cpp features.cpp

train: train.cpp nn.cpp features.h nn.h
	$(CXX) $(CXXFLAGS) -o train train.cpp nn.cpp

test: test.cpp nn.cpp features.h nn.h
	$(CXX) $(CXXFLAGS) -o test test.cpp nn.cpp

play: play.cpp nn.cpp gomoku.cpp features.cpp gomoku.h features.h nn.h
	$(CXX) $(CXXFLAGS) -o play play.cpp nn.cpp gomoku.cpp features.cpp

net_pick: net_pick.cpp gomoku.cpp features.cpp nn.cpp gomoku.h features.h nn.h
	$(CXX) $(CXXFLAGS) -o net_pick net_pick.cpp gomoku.cpp features.cpp nn.cpp

human_vs_net: human_vs_net.cpp gomoku.cpp features.cpp nn.cpp gomoku.h features.h nn.h
	$(CXX) $(CXXFLAGS) -o human_vs_net human_vs_net.cpp gomoku.cpp features.cpp nn.cpp

human_vs_net_all: human_vs_net_all.cpp gomoku.cpp features.cpp nn.cpp gomoku.h features.h nn.h
	$(CXX) $(CXXFLAGS) -o human_vs_net_all human_vs_net_all.cpp gomoku.cpp features.cpp nn.cpp

threat_diag: threat_diag.cpp tactics.cpp tactics.h gomoku.cpp features.cpp nn.cpp gomoku.h features.h nn.h
	$(CXX) $(CXXFLAGS) -o threat_diag threat_diag.cpp tactics.cpp gomoku.cpp features.cpp nn.cpp

human_vs_net_smart: human_vs_net_smart.cpp tactics.cpp tactics.h gomoku.cpp features.cpp nn.cpp gomoku.h features.h nn.h
	$(CXX) $(CXXFLAGS) -o human_vs_net_smart human_vs_net_smart.cpp tactics.cpp gomoku.cpp features.cpp nn.cpp

clean:
	-rm -f game gen_data train test play net_pick human_vs_net human_vs_net_all threat_diag human_vs_net_smart *.exe

.PHONY: all clean
